"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import type { RepoListItem, ReposResult } from "@/lib/github";
import { languageColor } from "@/lib/languages";
import { fill } from "@/i18n/dictionaries";
import { useLang } from "@/components/language-provider";
import { ProjectCard } from "@/components/project-card";

type SortMode = "language" | "search";

function normalize(text: string) {
  // Match Turkish dotted/dotless I as well as English repository names.
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replaceAll("ı", "i");
}

export function ProjectsClient({
  result,
  featuredNames,
}: {
  result: ReposResult;
  featuredNames: readonly string[];
}) {
  const { t } = useLang();
  const archive = featuredNames.length === 0;

  return (
    <section
      id="projeler"
      aria-labelledby="projeler-baslik"
      className="relative scroll-mt-10 px-5 pt-32 pb-20 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        {archive ? (
          <>
            <Link href="/#projeler" className="inline-flex min-h-11 items-center text-xs text-amber-soft hover:underline">
              ← {t.explorer.featured}
            </Link>
            <h1 className="mt-4 font-serif text-5xl sm:text-7xl">{t.explorer.allProjects}</h1>
          </>
        ) : (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="kicker-line font-mono text-[0.7rem] uppercase tracking-[0.3em] text-amber/90">
                {t.projects.kicker}
              </p>
              <h2
                id="projeler-baslik"
                className="mt-5 font-serif text-4xl leading-[1.02] tracking-[-0.01em] text-cream sm:text-5xl lg:text-6xl"
              >
                {t.projects.titleLine1}
                <br />
                <span className="italic text-amber-soft">
                  {t.projects.titleItalic}
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-pretty text-sm leading-relaxed text-cream-dim">
              {t.projects.description}
            </p>
          </div>
        </motion.div>
        )}

        <div className="mt-8">
          {result.ok ? (
            <ProjectsExplorer repos={result.repos} featuredNames={featuredNames} />
          ) : (
            <div
              role="status"
              className="rounded-2xl border border-line bg-night-soft/50 px-6 py-16 text-center"
            >
              <div
                aria-hidden
                className="mx-auto mb-6 h-10 w-10 rounded-full border border-amber/30"
                style={{
                  background:
                    "radial-gradient(circle, rgba(232,184,107,0.35) 0%, transparent 70%)",
                }}
              />
              <p className="font-serif text-2xl text-cream sm:text-3xl">
                {t.projects.errorTitle}
              </p>
              <p className="mt-3 font-mono text-xs text-muted">
                {result.code === "http" && result.status
                  ? fill(t.projects.errorReasons.http, { status: result.status })
                  : t.projects.errorReasons[result.code]}{" "}
                {t.projects.errorHint}
              </p>
              <a
                href="https://github.com/kdemirwarehouse"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-amber/40 bg-amber/10 px-5 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-amber-soft transition-colors duration-500 hover:bg-amber/15"
              >
                {t.projects.errorCta}
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ProjectsExplorer({
  repos,
  featuredNames,
}: {
  repos: RepoListItem[];
  featuredNames: readonly string[];
}) {
  const { t } = useLang();
  const [language, setLanguage] = useState<string>("*");
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(12);
  const [sort, setSort] = useState<SortMode>("language");

  const allLabel = t.explorer.all;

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
      const matchesLanguage = language === "*" || repo.language === language;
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
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label={t.explorer.filtersAria}
        >
          <FilterChip
            active={language === "*"}
            onClick={() => { setLanguage("*"); setLimit(12); }}
            label={allLabel}
            count={repos.length}
          />
          {languages.map((lang) => (
            <FilterChip
              key={lang}
              active={language === lang}
              onClick={() => { setLanguage(lang); setLimit(12); }}
              label={lang}
              count={repos.filter((r) => r.language === lang).length}
              color={languageColor(lang)}
            />
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <label htmlFor="repo-arama" className="sr-only">
              {t.explorer.searchLabel}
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
                setLimit(12);
                setQuery(event.target.value);
                setSort(event.target.value.trim() ? "search" : "language");
              }}
              placeholder={t.explorer.searchPlaceholder}
              className="w-full rounded-full border border-line bg-night-soft/70 py-3 pl-10 pr-4 font-mono text-base sm:text-sm text-cream placeholder:text-muted/80 transition-colors duration-500 focus:border-amber/50 focus:outline-none"
            />
          </div>

          <p
            className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted"
            aria-live="polite"
          >
            {fill(filtered.length === 1 ? t.explorer.countOne : t.explorer.count, {
              count: filtered.length,
            })}
            {language !== "*" && <span lang="en"> · {language}</span>}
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
            <p className="font-serif text-2xl text-cream">{t.explorer.emptyTitle}</p>
            <p className="mt-3 font-mono text-xs text-muted">{t.explorer.emptyHint}</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setLanguage("*");
                setSort("language");
              }}
              className="mt-7 rounded-full border border-amber/40 bg-amber/10 px-5 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-amber-soft transition-colors duration-500 hover:bg-amber/15"
            >
              {t.explorer.clear}
            </button>
          </motion.div>
        ) : (
          <motion.div key="results" layout>
            {featured.length > 0 && (
              <div className="mt-14">
                <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-amber/90">
                  {t.explorer.featured}
                </h3>
                <div className="mt-6 grid gap-5 lg:grid-cols-2">
                  {featured.map((repo, index) => (
                    <ProjectCard key={repo.id} repo={repo} featured index={index} />
                  ))}
                </div>
              </div>
            )}

            {rest.length > 0 && (
              <div className="mt-14">
                <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-muted">
                  {featured.length > 0
                    ? t.explorer.allProjects
                    : t.explorer.projectsOnly}
                </h3>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.slice(0, limit).map((repo, index) => (
                    <ProjectCard key={repo.id} repo={repo} index={index} />
                  ))}
                </div>
                {rest.length > limit && (
                  <button
                    type="button"
                    onClick={() => setLimit(limit + 12)}
                    className="mx-auto mt-10 flex min-h-12 items-center rounded-full border border-amber/40 px-6 text-sm text-amber-soft hover:bg-amber/10"
                  >
                    {t.explorer.more} ↓
                  </button>
                )}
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
      lang={color ? "en" : undefined}
      aria-pressed={active}
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-3 py-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] transition-all duration-500 ${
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
