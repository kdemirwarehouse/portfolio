"use client";

import { useLang } from "@/components/language-provider";
import { site } from "@/config/site";
import type { Project } from "@/config/projects";
import { fill } from "@/i18n/dictionaries";

export function ProjectLinks({ project }: { project: Project }) {
  const { t, lang } = useLang();
  const name = project.story[lang].title;
  return (
    <>
      <a
        href={`${site.githubUrl}/${project.repo}`}
        aria-label={fill(t.card.githubAria, { name })}
        target="_blank"
        rel="noopener noreferrer"
        className="relative inline-flex min-h-11 items-center gap-1 text-cream-dim hover:text-cream"
      >
        GitHub <span aria-hidden>↗</span>
      </a>
      {project.demo && (
        <a
          href={project.demo}
          aria-label={fill(t.card.demoAria, { name })}
          target="_blank"
          rel="noopener noreferrer"
          className="relative inline-flex min-h-11 items-center gap-1 text-amber-soft hover:text-cream"
        >
          {t.card.liveDemo} <span aria-hidden>↗</span>
        </a>
      )}
    </>
  );
}

export function TechList({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {project.technologies.map((tech) => (
        <li key={tech} className="rounded-full border border-line px-3 py-1 text-[0.7rem] text-cream-dim">
          {tech}
        </li>
      ))}
    </ul>
  );
}
