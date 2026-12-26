import type { GitHubActivityData } from "../types";
import { DEFAULT_USERNAME } from "../utils/yearRange";
import { fetchViaGraphQL } from "./githubGraphqlService";
import { fetchViaPublic, getPublicRepoCount } from "./githubPublicService";

export { getPublicRepoCount };

export async function getGitHubActivity(username = DEFAULT_USERNAME): Promise<GitHubActivityData | null> {
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    const graphqlData = await fetchViaGraphQL(username, token);
    if (graphqlData) return graphqlData;
  }
  return fetchViaPublic(username);
}
