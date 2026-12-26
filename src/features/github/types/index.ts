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
