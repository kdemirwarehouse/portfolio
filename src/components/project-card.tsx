"use client";

import { motion } from "framer-motion";
import type { RepoListItem } from "@/lib/github";
import { languageColor } from "@/lib/languages";
import { relativeTime } from "@/lib/time";
import { fill } from "@/i18n/dictionaries";
import { useLang } from "@/components/language-provider";

function StarIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current">
      <path d="M8 .9l2.1 4.4 4.8.6-3.5 3.3.9 4.8L8 11.7 3.7 14l.9-4.8L1.1 5.9l4.8-.6L8 .9z" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6.5 3.5H3.8A1.3 1.3 0 0 0 2.5 4.8v7.4a1.3 1.3 0 0 0 1.3 1.3h7.4a1.3 1.3 0 0 0 1.3-1.3V9.5" />
      <path d="M9.5 2.5h4v4" />
      <path d="M13.2 2.8L7.5 8.5" />
    </svg>
  );
}

export function ProjectCard({
  repo,
  featured = false,
  index = 0,
}: {
  repo: RepoListItem;
  featured?: boolean;
  index?: number;
}) {
  const { lang, t } = useLang();
  const visibleTopics = repo.topics.slice(0, featured ? 6 : 3);
  const hiddenTopics = repo.topics.length - visibleTopics.length;
  const starLabel =
    repo.stargazers_count === 1
      ? t.card.starsOne
      : fill(t.card.starsMany, { count: repo.stargazers_count });

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.04, 0.32),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-night-soft/70 transition-[transform,border-color,box-shadow] duration-500 ease-out hover:-translate-y-1.5 hover:border-amber/45 hover:shadow-[0_24px_60px_-28px_rgba(232,184,107,0.45),0_0_0_1px_rgba(232,184,107,0.08)] ${
        featured ? "p-7 sm:p-8" : "p-5 sm:p-6"
      }`}
    >
      {/* Warm lamp glow on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 15% 0%, rgba(232,184,107,0.16) 0%, rgba(232,184,107,0.05) 40%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-0 h-px opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(232,184,107,0.8), transparent)",
        }}
      />

      <div className="relative flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 [overflow-wrap:anywhere]">
            {featured && (
              <p className="mb-2 font-mono text-[0.65rem] uppercase tracking-[0.28em] text-amber/90">
                {t.card.featured}
              </p>
            )}
            <h3
              className={`font-serif leading-tight tracking-[-0.01em] text-cream ${
                featured ? "text-3xl sm:text-4xl" : "text-2xl"
              }`}
            >
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-amber"
              >
                {repo.name}
              </a>
            </h3>
          </div>
          {repo.stargazers_count > 0 && (
            <span
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber/25 px-2.5 py-1 font-mono text-[0.7rem] text-amber-soft"
              aria-label={starLabel}
            >
              <StarIcon />
              {repo.stargazers_count}
            </span>
          )}
        </div>

        <p
          className={`mt-4 text-pretty [overflow-wrap:anywhere] leading-relaxed text-cream-dim ${
            featured
              ? "max-w-2xl text-sm sm:text-base"
              : "line-clamp-3 text-[0.82rem]"
          }`}
        >
          {repo.description ?? t.card.noDescription}
        </p>

        {visibleTopics.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={t.card.topicsAria}>
            {visibleTopics.map((topic) => (
              <li
                key={topic}
                className="max-w-full rounded-full border border-line px-2.5 [overflow-wrap:anywhere] py-0.5 font-mono text-[0.65rem] lowercase tracking-wide text-muted transition-colors duration-500 group-hover:text-cream-dim"
              >
                #{topic}
              </li>
            ))}
            {hiddenTopics > 0 && (
              <li className="px-1 font-mono text-[0.65rem] text-muted">
                +{hiddenTopics}
              </li>
            )}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-7 font-mono text-[0.7rem] text-muted">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {repo.language && (
              <span className="inline-flex items-center gap-2 text-cream-dim">
                <span
                  aria-hidden
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: languageColor(repo.language),
                    boxShadow: `0 0 10px ${languageColor(repo.language)}55`,
                  }}
                />
                {repo.language}
              </span>
            )}
            <span>{relativeTime(repo.pushed_at, lang)}</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={fill(t.card.githubAria, { name: repo.name })}
              className="relative z-10 inline-flex min-h-11 items-center gap-1.5 text-cream-dim transition-colors duration-500 hover:text-amber-soft"
            >
              <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current">
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.5 7.5 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
              {t.card.github}
            </a>
            {repo.homepage && (
              <a
                href={repo.homepage}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={fill(t.card.demoAria, { name: repo.name })}
                className="relative z-10 inline-flex min-h-11 items-center gap-1.5 text-amber-soft transition-colors duration-500 hover:text-amber"
              >
                <ExternalIcon />
                {t.card.liveDemo}
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
