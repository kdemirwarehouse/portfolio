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

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-amber/40 bg-amber/10 px-2 font-mono text-[clamp(0.72rem,3.4vw,0.875rem)] text-amber-soft transition-colors hover:bg-amber/15 sm:w-auto sm:px-6"
              >
                {site.email}
              </a>
              {[
                { name: "GitHub", url: site.githubUrl },
                { name: "LinkedIn", url: site.linkedinUrl },
              ].map(({ name, url }) => (
                <a
                  key={name}
                  href={url}
                  lang="en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-line px-2 font-mono text-xs text-cream-dim transition-colors hover:border-amber/40 hover:text-cream sm:flex-none sm:px-6"
                >
                  {name} <span aria-hidden>↗</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
