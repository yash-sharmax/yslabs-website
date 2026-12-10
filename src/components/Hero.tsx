"use client";

import { useEffect, useRef, useState } from "react";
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

/** Headline line — slides up once the preloader is done (CSS transition only). */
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
      <span
        className="block transition-transform duration-700 ease-out"
        style={{
          transform: start ? "translateY(0)" : "translateY(112%)",
          transitionDelay: `${delay}s`,
        }}
      >
        {children}
      </span>
    </span>
  );
}

/** Fade-up helper — opacity + translateY via CSS transition, gated on `start`.
 * `pop` adds a slight scale (0.97 -> 1) for a stronger card entrance. */
function Fade({
  start,
  delay,
  className = "",
  children,
  pop = false,
}: {
  start: boolean;
  delay: number;
  className?: string;
  children: React.ReactNode;
  pop?: boolean;
}) {
  const hidden = pop ? "translateY(20px) scale(0.97)" : "translateY(16px)";
  return (
    <div
      className={className}
      style={{
        opacity: start ? 1 : 0,
        transform: start ? "translateY(0) scale(1)" : hidden,
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/** Counts 0 -> value once in view (plain requestAnimationFrame, no library). */
function CountUp({ value, start }: { value: number; start: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || !start) return;
    let raf = 0;
    let started = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || started) return;
        started = true;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / 1200);
          const eased = 1 - Math.pow(1 - p, 3);
          setN(Math.round(eased * value));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [start, value]);

  return <span ref={ref}>{String(n).padStart(2, "0")}</span>;
}

export default function Hero({ start }: { start: boolean }) {
  return (
    <section
      id="hero-stage"
      className="relative overflow-hidden pt-28 will-change-transform sm:pt-36 lg:pt-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Fade
          start={start}
          delay={0.05}
          className="glass-panel flex w-fit items-center gap-3 rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.25em] text-violet-bright"
        >
          <span className="h-px w-10 bg-violet" aria-hidden />
          {HERO_EYEBROW}
        </Fade>

        <div className="mt-8 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          {/* left: headline + subtext + CTAs */}
          <div>
            <h1 className="font-display text-[clamp(3.4rem,11vw,9.5rem)] uppercase leading-[0.88] tracking-[0.005em] text-paper lg:text-[clamp(3.4rem,9vw,8.5rem)]">
              <Line start={start} delay={0.1}>
                {HERO_LINES[0]}
              </Line>
              <Line start={start} delay={0.22}>
                {HERO_LINES[1]}{" "}
                <span className="gradient-text-violet">{HERO_LINES[2]}</span>
              </Line>
            </h1>

            <Fade start={start} delay={0.5}>
              <p className="mt-7 max-w-xl text-[13px] font-medium leading-relaxed tracking-[0.06em] text-paper/75 sm:text-sm">
                {HERO_SUBTEXT}
              </p>
            </Fade>

            <Fade start={start} delay={0.62}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet to-indigo px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.15em] text-white shadow-[0_0_36px_rgba(139,92,246,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_54px_rgba(139,92,246,0.7)]"
                >
                  {HERO_CTA_PRIMARY}
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-paper transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/70 hover:text-violet-bright hover:shadow-[0_0_28px_rgba(139,92,246,0.25)]"
                >
                  {HERO_CTA_SECONDARY}
                  <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </a>
              </div>
            </Fade>
          </div>

          {/* right: pillar cards — stronger staggered pop entrance; the
              whole column also rises very slightly with scroll (see
              ScrollEffects, #hero-pillars). CSS hover lift only, no tilt. */}
          <div id="hero-pillars" className="flex flex-col gap-4 will-change-transform lg:pt-2">
            {HERO_PILLARS.map((p, i) => (
              <Fade key={p.label} start={start} delay={0.55 + i * 0.15} pop>
                <div className="spot-card shine-card glass-strong group rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet/50 sm:p-7">
                  <div className="flex items-center gap-3 font-mono text-[12px] font-medium uppercase tracking-[0.22em] text-violet-bright">
                    <span className="text-violet transition-transform duration-300 group-hover:scale-x-150">—</span>
                    {p.label}
                  </div>
                  <p className="mt-2 text-[15px] leading-relaxed text-paper/85">
                    {p.desc}
                  </p>
                </div>
              </Fade>
            ))}
          </div>
        </div>

        {/* stats — each cell pops in one by one (staggered), count-up kept */}
        <Fade start={start} delay={0.9}>
          <div className="glass-panel mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-16 md:grid-cols-4 lg:mt-10">
            {HERO_STATS.map((s, i) => (
              <Fade
                key={s.label}
                start={start}
                delay={0.95 + i * 0.1}
                pop
                className="group bg-white/[0.03] transition-colors duration-300 hover:bg-white/[0.06]"
              >
                <div className="px-5 py-5">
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
              </Fade>
            ))}
          </div>
        </Fade>

        {/* scroll cue */}
        <Fade start={start} delay={1.15}>
          <a
            href="#about"
            className="group mx-auto mt-12 flex w-fit flex-col items-center gap-2 pb-10 font-mono text-[10px] uppercase tracking-[0.3em] text-mute transition-colors hover:text-violet-bright lg:mt-8 lg:pb-6"
          >
            {HERO_SCROLL_CUE}
            <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-1" />
          </a>
        </Fade>
      </div>
    </section>
  );
}
