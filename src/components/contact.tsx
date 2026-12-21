"use client";

import { site } from "@/config/site";
import { useLang } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";

export function Contact() {
  const { t } = useLang();

  return (
    <section
      id="iletisim"
      aria-labelledby="iletisim-baslik"
      className="relative scroll-mt-20 px-6 pb-24 pt-8 sm:px-10 lg:px-16 lg:pb-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-night-soft/50 px-6 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(232,184,107,0.16) 0%, rgba(232,184,107,0.04) 45%, transparent 70%)",
            }}
          />
          <Reveal className="relative">
            <p className="kicker-line font-mono text-[0.7rem] uppercase tracking-[0.3em] text-amber/90">
              {t.contact.kicker}
            </p>
            <h2
              id="iletisim-baslik"
              className="mt-5 max-w-2xl font-serif text-4xl leading-[1.02] tracking-[-0.01em] text-cream sm:text-5xl lg:text-6xl"
            >
              {t.contact.titleLine1}
              <br />
              <span className="italic text-amber-soft">{t.contact.titleItalic}</span>{" "}
              {t.contact.titleLine3}
            </h2>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
              <a
                href={`mailto:${site.email}`}
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-amber/40 bg-amber/10 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-amber-soft transition-all duration-500 hover:border-amber/70 hover:bg-amber/15 hover:shadow-[0_0_44px_-10px_rgba(232,184,107,0.5)]"
              >
                <span aria-hidden>✉</span>
                {site.email}
              </a>
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-cream-dim transition-all duration-500 hover:border-amber/40 hover:text-cream"
              >
                github.com/{site.githubUsername}
                <span
                  aria-hidden
                  className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
              <a
                href={site.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-cream-dim transition-all duration-500 hover:border-amber/40 hover:text-cream"
              >
                linkedin.com/in/demirabdulkadir
                <span
                  aria-hidden
                  className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
