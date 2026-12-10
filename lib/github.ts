export type RepoStat = {
  stars: number;
  pushedAt: string;
};

export type RepoStatsMap = Record<string, RepoStat>;

type GitHubRepoResponse = {
  name: string;
  stargazers_count: number;
  pushed_at: string | null;
};

const FALLBACK_STATS: RepoStatsMap = {
  zapirust: { stars: 0, pushedAt: "2026-12" },
  bima: { stars: 0, pushedAt: "2026-12" },
  harmonylaundry: { stars: 0, pushedAt: "2026-11" },
  "harmony-tauri": { stars: 0, pushedAt: "2026-04" },
  "harmony-kasir": { stars: 0, pushedAt: "2025-07" },
  efishy: { stars: 0, pushedAt: "2023-09" },
  jutra: { stars: 0, pushedAt: "2022-10" },
};

export async function fetchGitHubRepoStats(): Promise<RepoStatsMap> {
  try {
    const res = await fetch(
      "https://api.github.com/users/patriotkusuma/repos?sort=updated&per_page=30",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "patriotkusumasejati-portfolio",
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      return FALLBACK_STATS;
    }

    const repos = (await res.json()) as GitHubRepoResponse[];
    const stats: RepoStatsMap = { ...FALLBACK_STATS };
    for (const repo of repos) {
      if (repo.pushed_at) {
        stats[repo.name.toLowerCase()] = {
          stars: repo.stargazers_count,
          pushedAt: repo.pushed_at.slice(0, 7),
        };
      }
    }
    return stats;
  } catch {
    return FALLBACK_STATS;
  }
}
