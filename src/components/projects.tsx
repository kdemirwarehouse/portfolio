"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/components/language-provider";
import { ProjectLinks, TechList } from "@/components/project-links";
import { Reveal } from "@/components/reveal";
import { projects } from "@/config/projects";

export function Projects() {
  const { t, lang } = useLang();

  return (
    <section
      id="projeler"
      aria-labelledby="projeler-baslik"
      className="relative px-5 py-14 sm:px-10 sm:py-24 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker-line text-[0.7rem] uppercase tracking-[0.3em] text-amber/90">
                {t.projects.kicker}
              </p>
              <h2
                id="projeler-baslik"
                className="mt-5 font-serif text-[clamp(2.35rem,5vw,4rem)] leading-[1.04] tracking-[-0.01em] text-cream"
              >
                {t.projects.titleLine1}{" "}
                <span className="italic text-amber-soft">{t.projects.titleItalic}</span>
              </h2>
            </div>
            <Link
              href="/projeler"
              className="hidden min-h-11 items-center gap-3 text-sm text-cream-dim hover:text-amber sm:inline-flex"
            >
              {t.explorer.allProjects} →
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-6 sm:mt-12 md:grid-cols-2 lg:gap-8">
          {projects.map((project, index) => {
            const story = project.story[lang];
            // With an odd number of projects, the last card fills both columns.
            const wide = index === projects.length - 1 && index % 2 === 0;
            return (
              <article
                key={project.slug}
                className={`group relative isolate flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-night-soft/70 transition-colors duration-500 hover:border-amber/45 focus-within:border-amber ${
                  wide ? "md:col-span-2 md:flex-row" : ""
                }`}
              >
                <div
                  className={`relative aspect-[2.05] overflow-hidden bg-night ${
                    wide ? "md:aspect-auto md:w-1/2 md:shrink-0" : ""
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={story.alt}
                    fill
                    sizes="(max-width: 767px) 95vw, (max-width: 1280px) 46vw, 560px"
                    className={`object-cover saturate-[0.72] sepia-[0.18] transition duration-700 group-hover:saturate-100 group-hover:sepia-0 motion-safe:group-hover:scale-[1.025] ${
                      project.slug === "mardin-audio-guide"
                        ? "object-[50%_72%] scale-[1.2] motion-safe:group-hover:scale-[1.23]"
                        : project.slug === "smart-locker"
                          ? "object-[center_65%] brightness-[0.8] group-hover:brightness-100"
                          : ""
                    }`}
                  />
                  <div aria-hidden className="absolute inset-0 bg-linear-to-t from-night-soft via-night/5 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col px-5 pt-5 pb-3 sm:px-7 sm:pt-6 sm:pb-4">
                  <p className="text-[0.66rem] uppercase tracking-[0.17em] text-amber">
                    <span aria-hidden>0{index + 1} — </span>{story.category}
                  </p>
                  <h3 className="mt-3 font-serif text-4xl text-cream sm:text-[2.6rem]">
                    <Link
                      href={`/projeler/${project.slug}`}
                      className="after:absolute after:inset-0 hover:text-amber-soft focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-amber"
                    >
                      {story.title}
                    </Link>
                  </h3>
                  <p className="mt-3 mb-6 flex-1 text-pretty text-sm leading-6 text-cream-dim">
                    {story.summary}
                  </p>
                  <TechList project={project} />
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 border-t border-line pt-2 text-xs">
                    <span aria-hidden className="mr-auto inline-flex min-h-11 items-center gap-2 text-amber-soft">
                      {t.projects.details} →
                    </span>
                    <ProjectLinks project={project} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/projeler"
            className="inline-flex min-h-12 items-center gap-3 rounded-full border border-amber/40 bg-amber/10 px-6 text-sm text-amber-soft transition-colors hover:bg-amber/15"
          >
            {t.explorer.allProjects} →
          </Link>
        </div>
      </div>
    </section>
  );
}
