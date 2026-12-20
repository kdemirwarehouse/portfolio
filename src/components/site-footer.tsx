import { site } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line px-6 py-8 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <p className="flex items-center gap-2">
          <span aria-hidden className="h-1 w-1 rounded-full bg-amber/80" />
          Masa lambası ışığında, Next.js ile
        </p>
        <a
          href={site.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors duration-500 hover:text-amber-soft"
        >
          GitHub ↗
        </a>
      </div>
    </footer>
  );
}
