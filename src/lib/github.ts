export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubYearData {
  year: number;
  days: ContributionDay[];
  primaryLabel: "Total Commits" | "Total Contributions";
  primaryCount: number;
  pullRequests: number | null;
  activeDays: number;
}

export interface GitHubActivityData {
  username: string;
  startYear: number;
  years: GitHubYearData[];
  source: "graphql" | "public";
  includesPrivate: boolean;
}

const DEFAULT_USERNAME = "Akazelll";
const FALLBACK_START_YEAR = 2023;
const REVALIDATE_SECONDS = 86400;

const LEVEL_MAP: Record<string, 0 | 1 | 2 | 3 | 4> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

function clampLevel(level: number): 0 | 1 | 2 | 3 | 4 {
  if (level <= 0) return 0;
  if (level === 1) return 1;
  if (level === 2) return 2;
  if (level === 3) return 3;
  return 4;
}

function buildYearRange(startYear: number, endYear: number): number[] {
  const safeStart = Math.min(startYear, endYear);
  const years: number[] = [];
  for (let y = endYear; y >= safeStart; y--) {
    years.push(y);
  }
  return years;
}

interface GraphQLYearCollection {
  totalCommitContributions: number;
  restrictedContributionsCount: number;
  totalPullRequestContributions: number;
  contributionCalendar: {
    weeks: {
      contributionDays: {
        date: string;
        contributionCount: number;
        contributionLevel: string;
      }[];
    }[];
  };
}

async function fetchViaGraphQL(username: string, token: string): Promise<GitHubActivityData | null> {
  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
    "User-Agent": "akazelll-portfolio",
  };

  try {
    const metaRes = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers,
      body: JSON.stringify({
        query: "query($login: String!) { user(login: $login) { createdAt } }",
        variables: { login: username },
      }),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!metaRes.ok) return null;

    const metaJson = (await metaRes.json()) as {
      data?: { user?: { createdAt?: string } };
      errors?: unknown[];
    };
    if (metaJson.errors?.length || !metaJson.data?.user?.createdAt) return null;

    const currentYear = new Date().getUTCFullYear();
    const startYear = new Date(metaJson.data.user.createdAt).getUTCFullYear() || FALLBACK_START_YEAR;
    const yearList = buildYearRange(startYear, currentYear);

    const aliases = yearList
      .map(
        (y) => `y${y}: contributionsCollection(from: "${y}-01-01T00:00:00Z", to: "${y}-12-31T23:59:59Z") {
          totalCommitContributions
          restrictedContributionsCount
          totalPullRequestContributions
          contributionCalendar {
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }`
      )
      .join("\n");

    const calRes = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers,
      body: JSON.stringify({
        query: `query($login: String!) { user(login: $login) { ${aliases} } }`,
        variables: { login: username },
      }),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!calRes.ok) return null;

    const calJson = (await calRes.json()) as {
      data?: { user?: Record<string, GraphQLYearCollection | undefined> };
      errors?: unknown[];
    };
    const userNode = calJson.data?.user;
    if (calJson.errors?.length || !userNode) return null;

    let includesPrivate = false;
    const years: GitHubYearData[] = yearList.map((year) => {
      const col = userNode[`y${year}`];
      const days: ContributionDay[] = [];
      if (col) {
        for (const week of col.contributionCalendar.weeks) {
          for (const d of week.contributionDays) {
            if (!d.date.startsWith(`${year}-`)) continue;
            days.push({
              date: d.date,
              count: d.contributionCount,
              level: LEVEL_MAP[d.contributionLevel] ?? 0,
            });
          }
        }
      }

      const restricted = col?.restrictedContributionsCount ?? 0;
      const commits = col?.totalCommitContributions ?? 0;
      if (restricted > 0) includesPrivate = true;

      return {
        year,
        days,
        // Without repo scope, GitHub merges private commits/PRs/issues into restrictedContributionsCount
        primaryLabel: restricted > 0 ? "Total Contributions" : "Total Commits",
        primaryCount: commits + restricted,
        pullRequests: col?.totalPullRequestContributions ?? 0,
        activeDays: days.filter((d) => d.count > 0).length,
      };
    });

    return {
      username,
      startYear,
      years,
      source: "graphql",
      includesPrivate,
    };
  } catch {
    return null;
  }
}

async function fetchPublicPullRequests(username: string, year: number): Promise<number | null> {
  try {
    const query = `author:${username}+type:pr+created:${year}-01-01..${year}-12-31`;
    const res = await fetch(`https://api.github.com/search/issues?q=${query}&per_page=1`, {
      headers: { "User-Agent": "akazelll-portfolio" },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { total_count?: unknown };
    return typeof json.total_count === "number" && Number.isFinite(json.total_count)
      ? json.total_count
      : null;
  } catch {
    return null;
  }
}

async function fetchViaPublic(username: string): Promise<GitHubActivityData | null> {
  try {
    const [profileRes, contribRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers: { "User-Agent": "akazelll-portfolio" },
        next: { revalidate: REVALIDATE_SECONDS },
      }).catch(() => null),
      fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}`, {
        next: { revalidate: REVALIDATE_SECONDS },
      }),
    ]);

    if (!contribRes.ok) return null;

    const contribJson = (await contribRes.json()) as {
      total?: Record<string, number>;
      contributions?: { date: string; count: number; level: number }[];
    };
    if (!Array.isArray(contribJson.contributions)) return null;

    let startYear = FALLBACK_START_YEAR;
    if (profileRes?.ok) {
      const profileJson = (await profileRes.json()) as { created_at?: string };
      if (profileJson.created_at) {
        const parsed = new Date(profileJson.created_at).getUTCFullYear();
        if (Number.isFinite(parsed) && parsed > 2000) startYear = parsed;
      }
    }

    const currentYear = new Date().getUTCFullYear();
    const yearList = buildYearRange(startYear, currentYear);

    const prCounts = await Promise.all(yearList.map((year) => fetchPublicPullRequests(username, year)));

    const years: GitHubYearData[] = yearList.map((year, idx) => {
      const days: ContributionDay[] = contribJson.contributions!
        .filter((d) => d.date.startsWith(`${year}-`))
        .map((d) => ({
          date: d.date,
          count: d.count,
          level: clampLevel(d.level),
        }));

      const apiTotal = contribJson.total?.[String(year)];
      const computedTotal = days.reduce((sum, d) => sum + d.count, 0);

      return {
        year,
        days,
        primaryLabel: "Total Contributions",
        primaryCount: typeof apiTotal === "number" && Number.isFinite(apiTotal) ? apiTotal : computedTotal,
        pullRequests: prCounts[idx] ?? null,
        activeDays: days.filter((d) => d.count > 0).length,
      };
    });

    return {
      username,
      startYear,
      years,
      source: "public",
      includesPrivate: false,
    };
  } catch {
    return null;
  }
}

export async function getGitHubActivity(username = DEFAULT_USERNAME): Promise<GitHubActivityData | null> {
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    const graphqlData = await fetchViaGraphQL(username, token);
    if (graphqlData) return graphqlData;
  }
  return fetchViaPublic(username);
}
