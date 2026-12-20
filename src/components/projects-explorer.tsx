"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { RepoListItem } from "@/lib/github";
import { languageColor } from "@/lib/languages";
import { ProjectCard } from "@/components/project-card";

type SortMode = "language" | "search";

function normalize(text: string) {
  return text.toLocaleLowerCase("tr");
}

export function ProjectsExplorer({
  repos,
  featuredNames,
}: {
  repos: RepoListItem[];
  featuredNames: readonly string[];
}) {
  const [language, setLanguage] = useState<string>("Tümü");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortMode>("language");

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of repos) {
      if (repo.language)
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
    }
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "tr"))
      .map(([name]) => name);
  }, [repos]);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return repos.filter((repo) => {
      const matchesLanguage =
        language === "Tümü" || repo.language === language;
      if (!matchesLanguage) return false;
      if (!q) return true;
      const haystack = normalize(
        [repo.name, repo.description ?? "", ...repo.topics].join(" "),
      );
      return haystack.includes(q);
    });
  }, [repos, language, query]);

  const { featured, rest } = useMemo(() => {
    const order = new Map(featuredNames.map((name, i) => [name, i]));
    const isFeatured = (repo: RepoListItem) =>
      order.has(repo.name) || order.has(repo.name.toLowerCase());

    const featuredList = filtered
      .filter(isFeatured)
      .sort((a, b) => {
        const ai = order.get(a.name) ?? order.get(a.name.toLowerCase()) ?? 0;
        const bi = order.get(b.name) ?? order.get(b.name.toLowerCase()) ?? 0;
        return ai - bi;
      });

    const list = filtered.filter((repo) => !isFeatured(repo));
    if (sort === "search") {
      list.sort(
        (a, b) =>
          new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime(),
      );
    }
    return { featured: featuredList, rest: list };
  }, [filtered, featuredNames, sort]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Dile göre filtrele">
          <FilterChip
            active={language === "Tümü"}
            onClick={() => setLanguage("Tümü")}
            label="Tümü"
            count={repos.length}
          />
          {languages.map((lang) => (
            <FilterChip
              key={lang}
              active={language === lang}
              onClick={() => setLanguage(lang)}
              label={lang}
              count={repos.filter((r) => r.language === lang).length}
              color={languageColor(lang)}
            />
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <label htmlFor="repo-arama" className="sr-only">
              Proje ara
            </label>
            <span
              aria-hidden
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            >
              <svg
                viewBox="0 0 16 16"
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              >
                <circle cx="7" cy="7" r="4.5" />
                <path d="M10.5 10.5L14 14" />
              </svg>
            </span>
            <input
              id="repo-arama"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                if (event.target.value.trim()) setSort("search");
                else setSort("language");
              }}
              placeholder="Proje, açıklama ya da etiket ara…"
              className="w-full rounded-full border border-line bg-night-soft/70 py-2.5 pl-10 pr-4 font-mono text-xs text-cream placeholder:text-muted/80 transition-colors duration-500 focus:border-amber/50 focus:outline-none"
            />
          </div>

          <p
            className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted"
            aria-live="polite"
          >
            {filtered.length} proje
            {language !== "Tümü" ? ` · ${language}` : ""}
          </p>
        </div>
      </div>

      {/* Empty state */}
      <AnimatePresence mode="wait">
        {filtered.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-14 rounded-2xl border border-dashed border-line px-6 py-16 text-center"
          >
            <p className="font-serif text-2xl text-cream">
              Aramanla eşleşen bir proje yok.
            </p>
            <p className="mt-3 font-mono text-xs text-muted">
              Farklı bir kelime dene ya da filtreyi &ldquo;Tümü&rdquo; yap.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setLanguage("Tümü");
                setSort("language");
              }}
              className="mt-7 rounded-full border border-amber/40 bg-amber/10 px-5 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-amber-soft transition-colors duration-500 hover:bg-amber/15"
            >
              Filtreleri temizle
            </button>
          </motion.div>
        ) : (
          <motion.div key="results" layout>
            {featured.length > 0 && (
              <div className="mt-14">
                <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-amber/90">
                  Öne çıkanlar
                </h3>
                <div className="mt-6 grid gap-5 lg:grid-cols-2">
                  {featured.map((repo, index) => (
                    <ProjectCard
                      key={repo.id}
                      repo={repo}
                      featured
                      index={index}
                    />
                  ))}
                </div>
              </div>
            )}

            {rest.length > 0 && (
              <div className="mt-14">
                <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-muted">
                  {featured.length > 0 ? "Tüm projeler" : "Projeler"}
                </h3>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((repo, index) => (
                    <ProjectCard key={repo.id} repo={repo} index={index} />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
  count,
  color,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
  color?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] transition-all duration-500 ${
        active
          ? "border-amber/60 bg-amber/15 text-amber-soft shadow-[0_0_28px_-10px_rgba(232,184,107,0.6)]"
          : "border-line bg-night-soft/40 text-cream-dim hover:border-amber/35 hover:text-cream"
      }`}
    >
      {color && (
        <span
          aria-hidden
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: color }}
        />
      )}
      {label}
      <span className="text-muted">{count}</span>
    </button>
  );
}
