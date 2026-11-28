import { GITHUB_CONFIG } from "@/constants/github";
import type { GitHubRepo } from "@/types/content";

/** Forma mínima de la respuesta de la API de GitHub que usamos. */
interface GitHubApiRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
}

function toRepo(repo: GitHubApiRepo): GitHubRepo {
  return {
    id: repo.id,
    name: repo.name,
    url: repo.html_url,
    description: repo.description ?? "",
    language: repo.language,
    stars: repo.stargazers_count,
    pushedAt: repo.pushed_at,
  };
}

/** Repos públicos con cambios más recientes, sin forks, archivados ni ocultos. */
export async function fetchRecentRepos(signal?: AbortSignal): Promise<GitHubRepo[]> {
  const { apiUrl, user, maxRepos, hiddenRepos } = GITHUB_CONFIG;
  const response = await fetch(`${apiUrl}/users/${user}/repos?sort=pushed&per_page=30`, {
    signal,
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!response.ok) throw new Error(`GitHub API respondió ${response.status}`);

  const data = (await response.json()) as GitHubApiRepo[];
  const hidden = new Set<string>(hiddenRepos);

  return data
    .filter((repo) => !repo.fork && !repo.archived && !hidden.has(repo.name))
    .slice(0, maxRepos)
    .map(toRepo);
}

export function contributionChartUrl(): string {
  return `https://ghchart.rshah.org/${GITHUB_CONFIG.contributionChartColor}/${GITHUB_CONFIG.user}`;
}
