"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { SERVICES } from "@/lib/data";

const SPOTLIGHT_MS = 2200;

/**
 * The Spectrum: the six services as a segmented gradient bar and an
 * accordion list. The spotlight travels the spectrum on its own;
 * tap (or keyboard-focus) any row to jump it there. The active row
 * opens to show its description and tags. Transform/opacity only,
 * apart from the tap-driven row open.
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

  return (
    <section
      aria-label="Capabilities"
      className="border-y border-line bg-panel/40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-mute">
          <span>
            <span className="text-accent">◆</span>&nbsp;&nbsp;Capabilities —
            the spectrum
          </span>
          <span className="hidden sm:inline">Tap a service to open it</span>
        </div>

        {/* segmented spectrum bar */}
        <div
          className="mt-8 flex gap-1.5"
          role="tablist"
          aria-label="Services"
        >
          {SERVICES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={s.title}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`h-1.5 flex-1 rounded-full outline-none transition-all duration-500 focus-visible:outline-2 focus-visible:outline-accent/70 focus-visible:outline-offset-4 ${
                i === active ? "bg-gradient-s" : "bg-line hover:bg-line/70"
              }`}
            />
          ))}
        </div>

        <div className="glass mt-6 overflow-hidden rounded-2xl">
          {SERVICES.map((s, i) => {
            const isActive = i === active;
            return (
              <div
                key={s.title}
                className={`relative overflow-hidden border-line transition-colors duration-300 ${
                  i > 0 ? "border-t" : ""
                } ${isActive ? "bg-panel" : "bg-ink/60 hover:bg-panel/60"}`}
              >
                {/* diagonal light beam — a rotated stripe, not a gradient
                    wash: on a ~76px row a gradient's edge can only shift a
                    few dozen px, so it always reads as a corner glow. A
                    rotated beam crosses the row at a real angle. */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-[60%] left-[70px] h-[220%] w-[56px] rotate-[24deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.14)_50%,transparent)]"
                />
                {/* gradient edge on the active row */}
                <span
                  aria-hidden
                  className={`absolute inset-y-0 left-0 w-[3px] bg-gradient-s transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-expanded={isActive}
                  className="flex w-full items-center gap-4 px-5 py-5 text-left outline-none focus-visible:outline-2 focus-visible:outline-accent/70 focus-visible:outline-offset-[-2px] sm:px-7"
                >
                  <span
                    className={`font-mono text-[11px] tracking-[0.2em] transition-colors duration-300 ${
                      isActive ? "text-accent" : "text-mute"
                    }`}
                  >
                    {s.index}
                  </span>
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-xl border transition-all duration-300 ${
                      isActive
                        ? "border-accent/60 bg-accent/10 text-accent"
                        : "border-line bg-panel-2 text-mute"
                    }`}
                  >
                    <s.icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <span
                    className={`flex-1 font-display text-xl font-bold leading-tight tracking-tight transition-colors duration-300 sm:text-2xl ${
                      isActive ? "text-gradient" : "text-paper"
                    }`}
                  >
                    {s.title}
                  </span>
                  <Plus
                    className={`size-5 shrink-0 transition-transform duration-300 ${
                      isActive ? "rotate-45 text-accent" : "text-mute"
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      key="desc"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 sm:px-7 sm:pl-[4.75rem]">
                        <p className="max-w-2xl text-base leading-relaxed text-paper/90">
                          {s.desc}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {s.tags.map((t) => (
                            <span
                              key={t}
                              className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mute"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
