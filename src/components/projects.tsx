import { site } from "@/config/site";
import { getRepos } from "@/lib/github";
import { Reveal } from "@/components/reveal";
import { ProjectsExplorer } from "@/components/projects-explorer";

export async function Projects() {
  const result = await getRepos();

  return (
    <section
      id="projeler"
      aria-labelledby="projeler-baslik"
      className="relative scroll-mt-10 px-6 py-24 sm:px-10 lg:px-16 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="kicker-line font-mono text-[0.7rem] uppercase tracking-[0.3em] text-amber/90">
                00 — Projeler
              </p>
              <h2
                id="projeler-baslik"
                className="mt-5 font-serif text-4xl leading-[1.02] tracking-[-0.01em] text-cream sm:text-5xl lg:text-6xl"
              >
                Lambanın altındaki
                <br />
                <span className="italic text-amber-soft">işler.</span>
              </h2>
            </div>
            <p className="max-w-sm text-pretty text-sm leading-relaxed text-cream-dim">
              GitHub&apos;daki herkese açık depolarım doğrudan API üzerinden
              çekilir. Fork&apos;lar hariç, en son güncellenenler önce.
            </p>
          </div>
        </Reveal>

        <div className="mt-14">
          {result.ok ? (
            <ProjectsExplorer
              repos={result.repos}
              featuredNames={site.featuredRepos}
            />
          ) : (
            <div
              role="status"
              className="rounded-2xl border border-line bg-night-soft/50 px-6 py-16 text-center"
            >
              <div
                aria-hidden
                className="mx-auto mb-6 h-10 w-10 rounded-full border border-amber/30"
                style={{
                  background:
                    "radial-gradient(circle, rgba(232,184,107,0.35) 0%, transparent 70%)",
                }}
              />
              <p className="font-serif text-2xl text-cream sm:text-3xl">
                Projeler şu an yüklenemedi.
              </p>
              <p className="mt-3 font-mono text-xs text-muted">
                {result.reason} Biraz sonra tekrar dene ya da doğrudan GitHub
                profilime göz at.
              </p>
              <a
                href={site.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-amber/40 bg-amber/10 px-5 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-amber-soft transition-colors duration-500 hover:bg-amber/15"
              >
                github.com/{site.githubUsername} ↗
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
