"use client";

import { getImageProps } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/config/site";
import { useLang } from "@/components/language-provider";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
};

export function Hero() {
  const reduce = useReducedMotion();
  const { t } = useLang();
  const { props: desktop } = getImageProps({
    src: "/me-hero.jpg",
    alt: t.hero.photoAlt,
    width: 2560,
    height: 1440,
    sizes: "920px",
  });
  const { props: mobile } = getImageProps({
    src: "/me-hero-mobile.jpg",
    alt: t.hero.photoAlt,
    width: 1080,
    height: 1350,
    sizes: "(max-width: 480px) 85vw, 400px",
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <section
      aria-labelledby="hero-baslik"
      className="relative isolate flex min-h-svh flex-col justify-center overflow-clip px-5 pb-10 pt-28 sm:px-10 sm:pt-20 lg:px-16 lg:pb-28 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-5 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Photo — mobile: top, desktop: right */}
        <div className="relative order-1 mx-auto w-full max-w-[min(82vw,38svh,23rem)] lg:order-2 lg:max-w-[32rem] lg:justify-self-end">
          <motion.div
            aria-hidden
            className="absolute inset-[-18%] -z-10 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(232,184,107,0.28) 0%, rgba(232,184,107,0.10) 38%, transparent 68%)",
            }}
            initial={reduce ? undefined : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 2.8, delay: 0.35, ease }}
          />
          <motion.div
            className="hero-photo-mask relative aspect-[1.13] w-full lg:aspect-square"
            initial={
              reduce
                ? undefined
                : { opacity: 0, filter: "brightness(0.08) saturate(0.5) sepia(0.35)", scale: 1.04 }
            }
            animate={{
              opacity: 1,
              filter: "brightness(1) saturate(1) sepia(0)",
              scale: 1,
            }}
            transition={{ duration: 2.4, delay: 0.15, ease }}
          >
            <picture>
              <source media="(min-width: 1024px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
              <img {...mobile} alt={mobile.alt} className="h-full w-full object-cover object-[center_70%] lg:object-right" />
            </picture>
            {/* Warm lamp wash from the top-right corner */}
            <div
              aria-hidden
              className="absolute inset-0 mix-blend-soft-light"
              style={{
                background:
                  "radial-gradient(circle at 72% 18%, rgba(232,184,107,0.55) 0%, transparent 55%)",
              }}
            />
            {/* Bottom fade into the page background */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-night"
            />
          </motion.div>
        </div>

        {/* Text */}
        <motion.div
          className="order-2 text-center lg:order-1 lg:text-left"
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.14, delayChildren: 0.5 }}
        >
          <motion.h1
            id="hero-baslik"
            variants={fadeUp}
            transition={{ duration: 1.1, ease }}
            className="font-serif text-[clamp(3.25rem,9vw,6.75rem)] leading-[0.92] tracking-[-0.02em] text-cream"
          >
            A.Kadir
            <br className="hidden lg:block" />{" "}
            <span className="italic text-amber-soft">Demir</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 1, ease }}
            lang="en"
            className="mx-auto mt-5 font-mono text-[clamp(0.65rem,3vw,0.9rem)] uppercase tracking-[0.2em] text-amber/90 lg:mx-0 lg:mt-7 lg:tracking-[0.26em]"
          >
            Forward Deployed Engineer
          </motion.p>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.8, ease }}
            className="mx-auto mt-5 max-w-lg text-pretty text-[0.84rem] leading-[1.75] text-cream-dim sm:text-[0.95rem] lg:mx-0"
          >
            {t.hero.intro}
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 1, ease }}
            className="mt-7 flex flex-wrap items-center justify-center gap-5 lg:justify-start"
          >
            <a
              href="#projeler"
              className="group inline-flex items-center gap-2 rounded-full border border-amber/40 bg-amber/10 px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-amber-soft transition-all duration-500 hover:border-amber/70 hover:bg-amber/15 hover:shadow-[0_0_40px_-8px_rgba(232,184,107,0.45)]"
            >
              {t.hero.cta}
              <span aria-hidden className="transition-transform duration-500 group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
            <a
              lang="en"
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-[0.2em] text-muted underline-offset-8 transition-colors duration-500 hover:text-cream hover:underline"
            >
              {t.hero.github}
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#projeler"
        aria-label={t.hero.scrollLabel}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-muted transition-colors duration-500 hover:text-amber lg:flex"
        initial={reduce ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.8 }}
      >
        {t.hero.scroll}
        <span className="relative block h-10 w-px overflow-hidden bg-amber/15">
          <motion.span
            className="absolute left-0 top-0 block h-4 w-px bg-amber"
            animate={reduce ? undefined : { y: [-16, 40] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.a>
    </section>
  );
}
