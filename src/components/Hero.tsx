"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  HERO_CTA_PRIMARY,
  HERO_CTA_SECONDARY,
  HERO_EXPLODE_HINT,
  HERO_HUD,
  HERO_PILLARS,
  HERO_SCROLL_CUE,
  HERO_STATS,
  HERO_TAGLINE,
  HERO_TAGLINE_EMPHASIS,
  HERO_WORDMARK,
  WHATSAPP_URL,
  type HudItem,
} from "@/lib/content";
import IglooMark from "./IglooMark";

/** Fade-up helper — opacity + translateY via CSS transition, gated on `start`. */
function Fade({
  start,
  delay,
  className = "",
  children,
}: {
  start: boolean;
  delay: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={className}
      style={{
        opacity: start ? 1 : 0,
        transform: start ? "translateY(0)" : "translateY(16px)",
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

/* HUD annotation positions around the mark stage (desktop only). */
const HUD_POS: Record<HudItem["side"], string> = {
  tl: "left-[2%] top-[6%]",
  tr: "right-[2%] top-[6%]",
  l: "left-0 top-1/2 -translate-y-1/2",
  r: "right-0 top-1/2 -translate-y-1/2",
  bl: "bottom-[8%] left-[4%]",
  br: "bottom-[8%] right-[4%]",
};
/* Leader line points toward the mark: line after the text on the left
   side, before the text on the right side. */
const HUD_LINE_AFTER = new Set(["tl", "l", "bl"]);

function HudLabel({ item }: { item: HudItem }) {
  const lineAfter = HUD_LINE_AFTER.has(item.side);
  return (
    <div
      className={`pointer-events-none absolute flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ice/80 ${HUD_POS[item.side]}`}
      aria-hidden
    >
      {!lineAfter && (
        <>
          <span className="h-px w-8 bg-ice/50" />
          <span className="size-1 rounded-full bg-violet-bright" />
        </>
      )}
      <span>{item.text}</span>
      {lineAfter && (
        <>
          <span className="size-1 rounded-full bg-violet-bright" />
          <span className="h-px w-8 bg-ice/50" />
        </>
      )}
    </div>
  );
}

export default function Hero({ start }: { start: boolean }) {
  const taglineParts = HERO_TAGLINE.split(HERO_TAGLINE_EMPHASIS);

  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28">
      {/* mark stage — the Igloo object; ScrollEffects moves this wrapper
          (parallax + scale) for the scroll journey */}
      <div id="igloo-mark-wrap" className="relative mx-auto max-w-5xl px-5 will-change-transform sm:px-8">
        {/* HUD annotations (desktop) */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
          {HERO_HUD.map((h) => (
            <HudLabel key={h.text} item={h} />
          ))}
        </div>

        <Fade start={start} delay={0.1} className="flex justify-center">
          <IglooMark className="w-[min(72vw,340px)] sm:w-[min(56vw,400px)]" />
        </Fade>

        {/* HUD annotations (mobile) — compact row under the mark */}
        <Fade start={start} delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ice/75 lg:hidden">
            {HERO_HUD.map((h) => (
              <span key={h.text} className="flex items-center gap-1.5">
                <span className="size-1 rounded-full bg-violet-bright" />
                {h.text}
              </span>
            ))}
          </div>
        </Fade>
      </div>

      {/* hero copy — fades as the scroll journey progresses */}
      <div id="igloo-hero-fade" className="mx-auto max-w-7xl px-5 text-center sm:px-8">
        <Fade start={start} delay={0.35}>
          <h1 className="text-outline-ice mt-10 select-none font-display text-[clamp(3.4rem,12vw,9rem)] uppercase leading-[0.9] tracking-[0.02em]">
            {HERO_WORDMARK}
          </h1>
        </Fade>

        <Fade start={start} delay={0.5}>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.34em] text-paper/70 sm:text-xs">
            {taglineParts[0]}
            <span className="text-violet-bright">{HERO_TAGLINE_EMPHASIS}</span>
            {taglineParts[1]}
          </p>
        </Fade>

        <Fade start={start} delay={0.62}>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.25em] text-mute">
            {HERO_EXPLODE_HINT}
          </p>
        </Fade>

        <Fade start={start} delay={0.7}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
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

      {/* pillars + stats — compact strip under the hero fold */}
      <div className="mx-auto max-w-7xl px-5 pb-4 pt-14 sm:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {HERO_PILLARS.map((p, i) => (
            <Fade key={p.label} start={start} delay={0.8 + i * 0.1}>
              <div className="spot-card shine-card glass-card group h-full rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet/50 sm:p-6">
                <div className="flex items-center gap-3 font-mono text-[12px] font-medium uppercase tracking-[0.22em] text-violet-bright">
                  <span className="text-violet transition-transform duration-300 group-hover:scale-x-150">—</span>
                  {p.label}
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-paper/85">{p.desc}</p>
              </div>
            </Fade>
          ))}
        </div>

        <Fade start={start} delay={1.05}>
          <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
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
          </div>
        </Fade>

        {/* thin vertical scroll indicator, bottom-center */}
        <Fade start={start} delay={1.2}>
          <a
            href="#about"
            className="group mx-auto mt-12 flex w-fit flex-col items-center gap-3 pb-10 font-mono text-[10px] uppercase tracking-[0.3em] text-mute transition-colors hover:text-violet-bright"
          >
            {HERO_SCROLL_CUE}
            <span className="relative h-12 w-px overflow-hidden bg-line">
              <span className="absolute left-0 top-0 h-5 w-px bg-violet-bright transition-transform duration-500 group-hover:translate-y-7" />
            </span>
          </a>
        </Fade>
      </div>
    </section>
  );
}
