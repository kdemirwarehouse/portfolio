"use client";

import { site } from "@/config/site";
import { useLang } from "@/components/language-provider";
import { Reveal } from "@/components/reveal";

export function About() {
  const { t } = useLang();

  return (
    <section
      id="hakkimda"
      aria-labelledby="hakkimda-baslik"
      className="relative scroll-mt-20 px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="kicker-line font-mono text-[0.7rem] uppercase tracking-[0.3em] text-amber/90">
              {t.about.kicker}
            </p>
            <h2
              id="hakkimda-baslik"
              className="mt-5 font-serif text-4xl leading-[1.02] tracking-[-0.01em] text-cream sm:text-5xl lg:text-6xl"
            >
              {t.about.titleLine1}
              <br />
              <span className="italic text-amber-soft">{t.about.titleItalic}</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="space-y-8">
            <p className="max-w-xl text-pretty text-base leading-relaxed text-cream-dim sm:text-lg">
              {t.about.intro}
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {t.about.interests.map((interest) => (
                <li key={interest} className="flex items-center gap-2">
                  <span aria-hidden className="h-1 w-1 rounded-full bg-amber" />
                  {interest}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="mt-16 lg:mt-20">
          <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-muted">
            {t.about.technologiesHeading}
          </h3>
          <ul className="mt-6 flex flex-wrap gap-2.5" aria-label={t.about.technologiesAria}>
            {site.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line bg-night-soft/60 px-4 py-1.5 font-mono text-xs text-cream-dim transition-colors duration-500 hover:border-amber/40 hover:text-cream"
              >
                {tech}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
