export type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  pushed_at: string;
  updated_at: string;
  fork: boolean;
};

export type RepoListItem = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  pushed_at: string;
};

export type ReposErrorCode = "rateLimit" | "http" | "network" | "unexpected";

export type ReposResult =
  | { ok: true; repos: RepoListItem[] }
  | { ok: false; code: ReposErrorCode; status?: number };

const API_URL =
  "https://api.github.com/users/kdemirwarehouse/repos?per_page=100&sort=updated";

function cleanHomepage(homepage: string | null): string | null {
  if (!homepage) return null;
  const trimmed = homepage.trim();
  if (!trimmed) return null;
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export async function getRepos(): Promise<ReposResult> {
  try {
    const res = await fetch(API_URL, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "kdemirwarehouse-portfolio",
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      if (res.status === 403 || res.status === 429) {
        return { ok: false, code: "rateLimit" };
      }
      return { ok: false, code: "http", status: res.status };
    }

    const raw: unknown = await res.json();
    if (!Array.isArray(raw)) {
      return { ok: false, code: "unexpected" };
    }

    const repos = (raw as Repo[])
      .filter((repo) => !repo.fork && repo.name.toLowerCase() !== "kdemirwarehouse")
      .map<RepoListItem>((repo) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description,
        html_url: repo.html_url,
        homepage: cleanHomepage(repo.homepage),
        language: repo.language ?? null,
        stargazers_count: repo.stargazers_count ?? 0,
        forks_count: repo.forks_count ?? 0,
        topics: Array.isArray(repo.topics) ? repo.topics : [],
        pushed_at: repo.pushed_at,
      }));

    return { ok: true, repos };
  } catch {
    return { ok: false, code: "network" };
  }
}
