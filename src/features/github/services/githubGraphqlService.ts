import type { ContributionDay, GitHubActivityData, GitHubYearData } from "../types";
import { buildYearRange, FALLBACK_START_YEAR, LEVEL_MAP, REVALIDATE_SECONDS } from "../utils/yearRange";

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

export async function fetchViaGraphQL(username: string, token: string): Promise<GitHubActivityData | null> {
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

    return { username, startYear, years, source: "graphql", includesPrivate };
  } catch {
    return null;
  }
}
