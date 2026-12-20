import { site } from "@/config/site";

const links = [
  { href: "#projeler", label: "Projeler" },
  { href: "#hakkimda", label: "Hakkımda" },
  { href: "#iletisim", label: "İletişim" },
];

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 px-6 py-6 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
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
        <nav aria-label="Bölümler" className="flex items-center gap-5 sm:gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted transition-colors duration-500 hover:text-amber-soft sm:text-xs"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
