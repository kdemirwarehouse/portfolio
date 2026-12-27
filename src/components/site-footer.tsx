"use client";

import { site } from "@/config/site";
import { useLang } from "@/components/language-provider";

export function SiteFooter() {
  const { t } = useLang();

  return (
    <footer className="border-t border-line px-6 py-8 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted lg:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p className="flex items-center gap-2">
          <span aria-hidden className="h-1 w-1 rounded-full bg-amber/80" />
          {t.footer.tagline}
        </p>
        <div lang="en" className="flex items-center gap-6">
          <a
            href={site.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center transition-colors duration-500 hover:text-amber-soft"
          >
            {t.footer.github}
          </a>
          <a
            href={site.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center transition-colors duration-500 hover:text-amber-soft"
          >
            {t.footer.linkedin}
          </a>
        </div>
      </div>
    </footer>
  );
}
