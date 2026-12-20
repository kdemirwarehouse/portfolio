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

export type RepoListItem = Omit<Repo, "fork" | "updated_at"> & {
  updatedLabel: string;
};

export type ReposResult =
  | { ok: true; repos: RepoListItem[] }
  | { ok: false; reason: string };

const API_URL =
  "https://api.github.com/users/kdemirwarehouse/repos?per_page=100&sort=updated";

function toRelativeLabel(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "bilinmiyor";

  const seconds = Math.round((then - Date.now()) / 1000);
  const abs = Math.abs(seconds);
  const rtf = new Intl.RelativeTimeFormat("tr", { numeric: "auto" });

  if (abs < 60) return "az önce güncellendi";
  if (abs < 3600) return rtf.format(Math.round(seconds / 60), "minute");
  if (abs < 86400) return rtf.format(Math.round(seconds / 3600), "hour");
  if (abs < 86400 * 30) return rtf.format(Math.round(seconds / 86400), "day");
  if (abs < 86400 * 365)
    return rtf.format(Math.round(seconds / (86400 * 30)), "month");
  return rtf.format(Math.round(seconds / (86400 * 365)), "year");
}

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
      return {
        ok: false,
        reason:
          res.status === 403 || res.status === 429
            ? "GitHub API istek limiti aşıldı."
            : `GitHub API ${res.status} döndürdü.`,
      };
    }

    const raw: unknown = await res.json();
    if (!Array.isArray(raw)) {
      return { ok: false, reason: "Beklenmeyen API yanıtı." };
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
        updatedLabel: toRelativeLabel(repo.pushed_at),
      }));

    return { ok: true, repos };
  } catch {
    return { ok: false, reason: "GitHub'a ulaşılamadı." };
  }
}
