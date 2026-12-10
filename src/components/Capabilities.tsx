"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SERVICES } from "@/lib/data";

const SPOTLIGHT_MS = 1800;

/**
 * Replaces the old infinite marquee. A capabilities spotlight: the six
 * services sit as big editorial words and a lime spotlight moves across
 * them on its own; tap (or keyboard-focus) any word to jump the spotlight
 * there and read its one-line description below. Transform/opacity only.
 */
export default function Capabilities() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(
      () => setActive((a) => (a + 1) % SERVICES.length),
      SPOTLIGHT_MS
    );
    return () => window.clearInterval(id);
  }, [paused]);

  const current = SERVICES[active];

  return (
    <section
      aria-label="Capabilities"
      className="border-y border-line bg-panel/40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-mute">
          <span>
            <span className="text-lime">✦</span>&nbsp;&nbsp;Capabilities
          </span>
          <span className="hidden sm:inline">
            Tap a service to spotlight it
          </span>
        </div>

        <div className="mt-8 flex flex-wrap items-baseline gap-x-6 gap-y-4 sm:gap-x-8">
          {SERVICES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-pressed={i === active}
              className={`flex items-baseline gap-2 text-left font-display text-[clamp(1.6rem,4.5vw,3.2rem)] font-extrabold uppercase leading-none tracking-tight outline-none transition-all duration-500 focus-visible:outline-2 focus-visible:outline-lime/70 focus-visible:outline-offset-4 ${
                i === active
                  ? "scale-[1.04] text-lime"
                  : "text-outline hover:text-paper"
              }`}
            >
              <span className="font-mono text-[11px] font-normal tracking-[0.2em] text-mute">
                {s.index}
              </span>
              {s.title}
            </button>
          ))}
        </div>

        <div className="mt-8 min-h-16 border-t border-line pt-5 sm:min-h-12">
          <AnimatePresence mode="popLayout">
            <motion.p
              key={current.index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl text-base leading-relaxed"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">
                {current.index} — {current.title}
              </span>
              <span className="mt-1 block text-paper/90">{current.desc}</span>
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
