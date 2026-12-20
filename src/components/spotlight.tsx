"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect } from "react";

export function Spotlight() {
  const reduce = useReducedMotion();
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const sx = useSpring(x, { stiffness: 90, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 90, damping: 22, mass: 0.6 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, x, y]);

  if (reduce) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden md:block"
    >
      <motion.div
        className="absolute h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
        style={{
          left: sx,
          top: sy,
          background:
            "radial-gradient(circle, rgba(232,184,107,0.10) 0%, rgba(232,184,107,0.045) 32%, rgba(232,184,107,0.012) 55%, transparent 70%)",
        }}
      />
      <motion.div
        className="absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber/15 shadow-[inset_0_0_40px_rgba(232,184,107,0.08)]"
        style={{ left: sx, top: sy }}
      />
    </div>
  );
}
