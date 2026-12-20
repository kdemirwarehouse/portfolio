"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/config/site";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
};

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-baslik"
      className="relative isolate flex min-h-svh flex-col justify-center px-6 pb-16 pt-24 sm:px-10 lg:px-16 lg:pb-20 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* Photo — mobile: top, desktop: right */}
        <div className="relative order-1 mx-auto w-full max-w-[19rem] sm:max-w-sm lg:order-2 lg:max-w-[30rem] lg:justify-self-end">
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
            className="hero-photo-mask relative aspect-square w-full"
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
            <Image
              src="/me.jpg"
              alt="Abdulkadir Demir'in karanlık bir odada masa lambasının sıcak ışığı altında çekilmiş portresi"
              fill
              priority
              sizes="(max-width: 640px) 76vw, (max-width: 1024px) 384px, 480px"
              className="object-cover"
            />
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
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.9, ease }}
            className="font-mono text-[0.7rem] uppercase tracking-[0.32em] text-amber/90 sm:text-xs"
          >
            {site.school} · {site.role}
          </motion.p>

          <motion.h1
            id="hero-baslik"
            variants={fadeUp}
            transition={{ duration: 1.1, ease }}
            className="mt-5 font-serif text-[clamp(3rem,10vw,6.75rem)] leading-[0.92] tracking-[-0.02em] text-cream"
          >
            Abdulkadir
            <br />
            <span className="italic text-amber-soft">Demir</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 1, ease }}
            className="mx-auto mt-7 max-w-md text-pretty text-sm leading-relaxed text-cream-dim sm:text-base lg:mx-0"
          >
            {site.tagline}
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 1, ease }}
            className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <a
              href="#projeler"
              className="group inline-flex items-center gap-2 rounded-full border border-amber/40 bg-amber/10 px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-amber-soft transition-all duration-500 hover:border-amber/70 hover:bg-amber/15 hover:shadow-[0_0_40px_-8px_rgba(232,184,107,0.45)]"
            >
              Projeleri gör
              <span aria-hidden className="transition-transform duration-500 group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
            <a
              href={site.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-[0.2em] text-muted underline-offset-8 transition-colors duration-500 hover:text-cream hover:underline"
            >
              GitHub
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#hakkimda"
        aria-label="Aşağı kaydır: Hakkımda bölümüne git"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-muted transition-colors duration-500 hover:text-amber sm:flex"
        initial={reduce ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.8 }}
      >
        Kaydır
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
