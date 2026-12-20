"use client";

import { site } from "@/config/site";
import { useLang } from "@/components/language-provider";
import type { Lang } from "@/i18n/dictionaries";

const langOptions: { value: Lang; label: string }[] = [
  { value: "tr", label: "TR" },
  { value: "en", label: "EN" },
];

export function SiteHeader() {
  const { lang, setLang, t } = useLang();

  const links = [
    { href: "#projeler", label: t.nav.projects },
    { href: "#hakkimda", label: t.nav.about },
    { href: "#iletisim", label: t.nav.contact },
  ];

  return (
    <header className="absolute inset-x-0 top-0 z-30 px-6 py-6 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <a
          href="#icerik"
          className="group inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.24em] text-cream-dim transition-colors duration-500 hover:text-cream"
        >
          <span
            aria-hidden
            className="inline-block h-2 w-2 rounded-full bg-amber shadow-[0_0_14px_2px_rgba(232,184,107,0.55)] transition-transform duration-500 group-hover:scale-125"
          />
          {site.shortName}
        </a>

        <div className="flex items-center gap-5 sm:gap-8">
          <nav
            aria-label={t.nav.aria}
            className="hidden items-center gap-4 sm:flex sm:gap-7"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-muted transition-colors duration-500 hover:text-amber-soft sm:text-xs sm:tracking-[0.2em]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div
            role="group"
            aria-label={t.langLabel}
            className="inline-flex items-center rounded-full border border-line bg-night-soft/60 p-0.5 font-mono text-[0.65rem] uppercase tracking-[0.16em]"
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
                  className={`rounded-full px-2.5 py-1 transition-all duration-500 ${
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
      </div>
    </header>
  );
}
