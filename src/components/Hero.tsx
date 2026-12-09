"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  HERO_CTA_PRIMARY,
  HERO_CTA_SECONDARY,
  HERO_EYEBROW,
  HERO_LINES,
  HERO_PILLARS,
  HERO_SCROLL_CUE,
  HERO_STATS,
  HERO_SUBTEXT,
  WHATSAPP_URL,
} from "@/lib/content";
import Magnetic from "./Magnetic";
import TiltCard from "./TiltCard";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Line({
  children,
  start,
  delay,
  className = "",
}: {
  children: React.ReactNode;
  start: boolean;
  delay: number;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "112%" }}
        animate={start ? { y: 0 } : { y: "112%" }}
        transition={{ duration: 0.95, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Counts 0 -> value once in view (numeric stats only). */
function CountUp({ value, start }: { value: number; start: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start || !inView) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [start, inView, value]);
  return (
    <span ref={ref}>{String(n).padStart(2, "0")}</span>
  );
}

export default function Hero({ start }: { start: boolean }) {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      {/* floating squares */}
      {!reduce && (
        <>
          <motion.span
            aria-hidden
            className="absolute right-[8%] top-[16%] size-4 border border-violet/50 bg-violet/20"
            animate={{ y: [0, -16, 0], rotate: [0, 12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.span
            aria-hidden
            className="absolute bottom-[24%] left-[3%] hidden size-6 border border-indigo/40 bg-indigo/10 md:block"
            animate={{ y: [0, 14, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.span
            aria-hidden
            className="absolute right-[42%] top-[58%] size-3 bg-violet/60"
            animate={{ y: [0, -10, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={start ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-violet-bright"
        >
          <span className="h-px w-10 bg-violet" aria-hidden />
          {HERO_EYEBROW}
        </motion.div>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* left: headline + subtext + CTAs */}
          <div>
            <h1 className="font-display text-[clamp(3.4rem,11vw,9.5rem)] uppercase leading-[0.88] tracking-[0.005em] text-paper">
              <Line start={start} delay={0.1}>
                {HERO_LINES[0]}
              </Line>
              <Line start={start} delay={0.22}>
                {HERO_LINES[1]}{" "}
                <span className="gradient-text-violet animate-gradient-pan">
                  {HERO_LINES[2]}
                </span>
              </Line>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={start ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
              className="mt-7 max-w-xl text-[13px] font-medium leading-relaxed tracking-[0.06em] text-paper/75 sm:text-sm"
            >
              {HERO_SUBTEXT}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={start ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              transition={{ duration: 0.8, delay: 0.62, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Magnetic strength={0.35}>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet to-indigo px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.15em] text-white shadow-[0_0_36px_rgba(139,92,246,0.45)] transition-shadow duration-300 hover:shadow-[0_0_54px_rgba(139,92,246,0.7)]"
                >
                  {HERO_CTA_PRIMARY}
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
              <Magnetic strength={0.3}>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-paper transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/70 hover:text-violet-bright hover:shadow-[0_0_28px_rgba(139,92,246,0.25)]"
                >
                  {HERO_CTA_SECONDARY}
                  <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              </Magnetic>
            </motion.div>
          </div>

          {/* right: pillar cards */}
          <div className="flex flex-col gap-4 lg:pt-2">
            {HERO_PILLARS.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, x: 48 }}
                animate={start ? { opacity: 1, x: 0 } : { opacity: 0, x: 48 }}
                transition={{ duration: 0.8, delay: 0.55 + i * 0.13, ease: EASE }}
              >
                <TiltCard className="glass-card group rounded-2xl p-6 transition-colors duration-300 hover:border-violet/50 sm:p-7">
                  <div className="flex items-center gap-3 font-mono text-[12px] font-medium uppercase tracking-[0.22em] text-violet-bright">
                    <span className="text-violet transition-transform duration-300 group-hover:scale-x-150">—</span>
                    {p.label}
                  </div>
                  <p className="mt-2 text-[15px] leading-relaxed text-paper/85">
                    {p.desc}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={start ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.8, delay: 0.95, ease: EASE }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-16 md:grid-cols-4"
        >
          {HERO_STATS.map((s) => (
            <div
              key={s.label}
              className="group bg-panel px-5 py-5 transition-colors duration-300 hover:bg-panel-2"
            >
              <div className="font-display text-3xl text-paper transition-colors duration-300 group-hover:text-violet-bright sm:text-4xl">
                {s.count !== undefined ? (
                  <CountUp value={s.count} start={start} />
                ) : (
                  s.value
                )}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* scroll cue */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={start ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 1.15 }}
          className="group mx-auto mt-12 flex w-fit flex-col items-center gap-2 pb-10 font-mono text-[10px] uppercase tracking-[0.3em] text-mute transition-colors hover:text-violet-bright"
        >
          {HERO_SCROLL_CUE}
          <motion.span
            animate={reduce ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="size-4" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
