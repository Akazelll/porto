import type { ContributionDay, GitHubActivityData, GitHubYearData } from "../types";
import { buildYearRange, clampLevel, DEFAULT_USERNAME, FALLBACK_START_YEAR, REVALIDATE_SECONDS } from "../utils/yearRange";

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

export async function fetchViaPublic(username: string): Promise<GitHubActivityData | null> {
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
        .map((d) => ({ date: d.date, count: d.count, level: clampLevel(d.level) }));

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

    return { username, startYear, years, source: "public", includesPrivate: false };
  } catch {
    return null;
  }
}

// Original (non-fork) public repos on GitHub, refreshed at build + revalidated daily; failed fetch -> null (stat hidden, never a fake number)
export async function getPublicRepoCount(username = DEFAULT_USERNAME): Promise<number | null> {
  try {
    let count = 0;
    for (let page = 1; page <= 10; page++) {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&type=owner&page=${page}`,
        { next: { revalidate: REVALIDATE_SECONDS } },
      );
      if (!res.ok) return null;
      const repos = (await res.json()) as { fork?: boolean }[];
      count += repos.filter((r) => !r.fork).length;
      if (repos.length < 100) return count;
    }
    return count; // shortcut: caps at 1000 owned repos; upgrade to Link-header follow if ever hit
  } catch {
    return null;
  }
}
