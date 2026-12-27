"use client";

import Link from "next/link";
import { site } from "@/config/site";
import { useLang } from "@/components/language-provider";
import type { Lang } from "@/i18n/dictionaries";

const langOptions: { value: Lang; label: string }[] = [
  { value: "tr", label: "TR" },
  { value: "en", label: "EN" },
];

export function SkipLink() {
  const { t } = useLang();
  return (
    <a
      href="#icerik"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-amber focus:px-4 focus:py-2 focus:text-sm focus:text-night"
    >
      {t.skipLink}
    </a>
  );
}

export function SiteHeader() {
  const { lang, setLang, t } = useLang();

  const links = [
    { href: "/#projeler", label: t.nav.projects },
    { href: "/#hakkimda", label: t.nav.about },
    { href: "/#iletisim", label: t.nav.contact },
  ];

  return (
    <header className="absolute inset-x-0 top-0 z-30 px-5 pt-3 sm:px-10 sm:pt-5 lg:px-16">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center sm:grid-cols-[1fr_auto_auto] sm:gap-7">
        <Link
          href="/"
          lang="en"
          className="group inline-flex min-h-11 w-fit items-center gap-2.5 font-mono text-xs uppercase tracking-[0.24em] text-cream-dim transition-colors hover:text-cream"
        >
          <span
            aria-hidden
            className="inline-block h-2 w-2 rounded-full bg-amber shadow-[0_0_14px_2px_rgba(232,184,107,0.55)] transition-transform group-hover:scale-125"
          />
          {site.shortName}
        </Link>

        <nav
          aria-label={t.nav.aria}
          className="col-span-2 row-start-2 flex items-center justify-between sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:gap-6"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center font-mono text-[0.68rem] uppercase tracking-[0.14em] text-cream-dim transition-colors hover:text-amber-soft sm:text-xs"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div
          role="group"
          aria-label={t.langLabel}
          className="inline-flex items-center justify-self-end rounded-full border border-line bg-night-soft/60 p-0.5 font-mono text-[0.65rem] uppercase tracking-[0.16em]"
        >
          {langOptions.map((option) => {
            const active = lang === option.value;
            return (
              <button
                key={option.value}
                type="button"
                lang={option.value}
                aria-pressed={active}
                onClick={() => setLang(option.value)}
                className={`min-h-10 min-w-11 rounded-full px-2.5 py-1 transition-all duration-500 ${
                  active
                    ? "bg-amber/15 text-amber-soft shadow-[0_0_18px_-6px_rgba(232,184,107,0.7)]"
                    : "text-muted hover:text-cream"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
