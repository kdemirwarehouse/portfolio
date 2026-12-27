"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/components/language-provider";
import { ProjectLinks, TechList } from "@/components/project-links";
import type { Project } from "@/config/projects";

export function ProjectDetail({ project }: { project: Project }) {
  const { t, lang } = useLang();
  const story = project.story[lang];
  return (
    <article className="mx-auto max-w-6xl px-5 pt-32 pb-20 sm:px-10 lg:pb-32">
      <Link href="/#projeler" className="inline-flex min-h-11 items-center text-xs text-cream-dim hover:text-amber">
        ← {t.explorer.featured}
      </Link>
      <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="kicker-line text-xs uppercase tracking-[0.18em] text-amber">{story.category}</p>
          <h1 className="mt-4 font-serif text-5xl text-balance sm:text-7xl">{story.title}</h1>
          <p className="my-6 text-pretty leading-relaxed text-cream-dim">{story.summary}</p>
          <TechList project={project} />
          <div className="mt-5 flex gap-6 text-sm">
            <ProjectLinks project={project} />
          </div>
        </div>
        <a
          href={project.image}
          target="_blank"
          rel="noopener noreferrer"
          className="group text-xs text-cream-dim hover:text-amber"
        >
          <div className="relative aspect-video rounded-xl border border-line bg-night-soft">
            <Image
              src={project.image}
              alt={story.alt}
              fill
              sizes="(min-width: 1024px) 500px, 95vw"
              className="rounded-xl object-contain"
            />
          </div>
          <span className="inline-flex min-h-11 items-center">{t.projects.expand} ↗</span>
        </a>
      </div>
      <div className="mt-10 border-t border-line">
        {(["problem", "solution", "outcome"] as const).map((key) => (
          <section key={key} className="grid gap-4 border-b border-line py-8 md:grid-cols-[1fr_2fr]">
            <h2 className="font-serif text-4xl italic text-amber-soft">{t.projects[key]}</h2>
            <p className="text-pretty text-sm leading-7 text-cream-dim sm:text-base sm:leading-8">{story[key]}</p>
          </section>
        ))}
      </div>
      <Link href="/projeler" className="mt-10 inline-flex min-h-12 items-center rounded-full border border-amber/40 px-6 text-sm text-amber-soft hover:bg-amber/10">
        {t.explorer.allProjects} →
      </Link>
    </article>
  );
}
