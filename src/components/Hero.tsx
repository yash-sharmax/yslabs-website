"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CoreFallback from "./CoreFallback";
import {
  BASED_LINE,
  HERO_CTA_PRIMARY,
  HERO_CTA_SECONDARY,
  HERO_EYEBROW,
  HERO_SCRUB_STAGES,
  HERO_SCROLL_CUE,
} from "@/lib/content";

const DigitalCore = dynamic(() => import("./DigitalCore"), { ssr: false });

/** Shared scrub progress (0 → 1) read by the WebGL core and the SVG fallback. */
export type ScrubState = { p: number };

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (x: number) => {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
};

/**
 * Pinned hero — a scroll-scrubbed 3D film.
 *
 * The hero pins for ~280% of viewport scroll while a GSAP scrub timeline
 * drives: the WebGL camera flying through 3D space, the core rotating on
 * all three axes with panels separating/reassembling and nodes lighting
 * in sequence, and stage captions crossfading with real 3D perspective
 * reveals. On mobile the same scrub drives the lightweight SVG core
 * (CSS 3D transforms, transform/opacity only). Under prefers-reduced-
 * motion there is no pin and no scrub — a static hero instead.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lastStage = useRef(-1);
  const scrubRef = useRef<ScrubState>({ p: 0 });
  const reduce = useReducedMotion();
  const [can3D, setCan3D] = useState(false);

  // WebGL only on capable desktop devices; otherwise the SVG fallback.
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const wide = window.innerWidth >= 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || !wide || reduced) return;
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (gl) setCan3D(true);
    } catch {
      setCan3D(false);
    }
  }, []);

  // Mount entrance (wrappers only — stage blocks are scrub-driven).
  useEffect(() => {
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );
      gsap.fromTo(
        coreRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 0.9, delay: 0.15, ease: "power3.out" }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reduce]);

  // Scrub: pin the hero and drive stage captions + progress UI directly.
  useEffect(() => {
    if (reduce || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const applyProgress = (p: number) => {
      scrubRef.current.p = p;
      const n = HERO_SCRUB_STAGES.length;
      // SEQUENTIAL crossfade — never two captions at once. Each interval
      // between anchors is split into: outgoing fades out [0, 0.25], a
      // short dead beat where nothing is visible [0.25, 0.35], incoming
      // fades in with its 3D perspective reveal [0.35, 0.60], then holds
      // fully visible [0.60, 1]. The outgoing caption reaches opacity 0
      // and visibility hidden BEFORE the incoming one becomes legible.
      const u = p * (n - 1);
      const f = Math.min(n - 2, Math.floor(u));
      const frac = u - f;
      stageRefs.current.forEach((el, i) => {
        if (!el) return;
        let opacity = 0;
        let rx = 0;
        let tz = 0;
        let y = 0;
        if (i === f) {
          // Outgoing: 3D perspective exit, fully gone by frac 0.25.
          const t = clamp01(frac / 0.25);
          opacity = 1 - smooth(t);
          const e = smooth(t);
          rx = -32 * e;
          tz = -160 * e;
          y = -26 * e;
        } else if (i === f + 1) {
          // Incoming: 3D perspective entrance, legible only after 0.35.
          const t = clamp01((frac - 0.35) / 0.25);
          opacity = smooth(t);
          const e = 1 - smooth(t);
          rx = 32 * e;
          tz = -160 * e;
          y = 26 * e;
        }
        el.style.opacity = String(opacity);
        el.style.visibility = opacity < 0.01 ? "hidden" : "visible";
        el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) translateZ(${tz.toFixed(1)}px) translateY(${y.toFixed(1)}px)`;
      });
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }
      if (cueRef.current) {
        cueRef.current.style.opacity = String(clamp01(1 - p * 9));
      }
      if (pctRef.current) {
        pctRef.current.textContent = `${String(Math.round(p * 100)).padStart(2, "0")}%`;
      }
      const stage = Math.min(n - 1, Math.round(p * (n - 1)));
      if (stage !== lastStage.current) {
        lastStage.current = stage;
        dotRefs.current.forEach((btn, i) => {
          if (!btn) return;
          btn.dataset.active = i === stage ? "true" : "false";
          btn.setAttribute("aria-current", i === stage ? "step" : "false");
        });
      }
    };

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "+=280%",
      scrub: 1,
      pin: true,
      anticipatePin: 1,
      onUpdate: (self) => applyProgress(self.progress),
      onRefresh: (self) => applyProgress(self.progress),
    });
    applyProgress(0);
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      st.kill();
    };
  }, [reduce]);

  const stages = reduce ? [HERO_SCRUB_STAGES[0]] : HERO_SCRUB_STAGES;

  return (
    <section
      ref={sectionRef}
      className={
        reduce
          ? "relative overflow-hidden bg-white pt-[72px]"
          : "relative h-svh min-h-[620px] overflow-hidden bg-white pt-[72px]"
      }
      aria-label="Introduction"
    >
      <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
      <div className="glow-blue absolute -top-32 right-0 h-[480px] w-[480px]" aria-hidden="true" />
      <div className="glow-cyan absolute bottom-0 left-0 h-[360px] w-[360px]" aria-hidden="true" />

      <div
        ref={contentRef}
        className="relative mx-auto flex h-full max-w-7xl flex-col px-5 pb-[76px] sm:px-8 lg:grid lg:grid-cols-2 lg:items-center lg:gap-6"
      >
        {/* Caption column — stage stack */}
        <div className="relative flex shrink-0 flex-col justify-center pt-6 lg:pt-0">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-blue uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
            {HERO_EYEBROW}
          </span>

          <div
            className={
              reduce
                ? "relative mt-5"
                : "relative mt-5 h-[296px] sm:h-[330px] lg:h-[400px]"
            }
          >
            {stages.map((stage, i) => (
              <div
                key={stage.label}
                ref={(el) => {
                  stageRefs.current[i] = el;
                }}
                className={
                  reduce
                    ? "relative"
                    : "absolute inset-0 flex flex-col justify-center will-change-transform"
                }
                style={reduce ? undefined : i === 0 ? { opacity: 1 } : { opacity: 0, visibility: "hidden" }}
                aria-hidden={!reduce && i !== 0}
              >
                {i === 0 ? (
                  <>
                    <h1 className="font-display text-[2.05rem] leading-[1.08] font-bold tracking-tight text-balance text-ink sm:text-6xl lg:text-[4.25rem]">
                      Technology That Moves{" "}
                      <span className="bg-gradient-to-r from-blue to-cyan bg-clip-text text-transparent">
                        Your Business
                      </span>{" "}
                      Forward.
                    </h1>
                    <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-lg">
                      {stage.caption}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <Link
                        href="/#services"
                        className="btn-shine inline-flex items-center gap-2 rounded-full bg-blue px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue/25 transition-all hover:bg-blue-dark hover:shadow-xl hover:shadow-blue/30"
                      >
                        {HERO_CTA_PRIMARY}
                        <ArrowRight className="relative z-[2] h-4 w-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:border-blue hover:text-blue"
                      >
                        {HERO_CTA_SECONDARY}
                      </Link>
                    </div>
                    <p className="mt-5 text-xs font-medium tracking-wide text-muted">
                      {BASED_LINE}
                    </p>
                  </>
                ) : (
                  <>
                    <span className="text-xs font-bold tracking-[0.28em] text-blue uppercase">
                      {String(i + 1).padStart(2, "0")} · {stage.label}
                    </span>
                    <h2 className="mt-3 font-display text-[2.6rem] leading-[1.05] font-bold tracking-tight text-ink sm:text-6xl lg:text-[4rem]">
                      {stage.title}
                    </h2>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-muted sm:text-lg">
                      {stage.caption}
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Core column */}
        <div ref={coreRef} className="relative flex min-h-0 flex-1 flex-col lg:h-full lg:justify-center">
          <div className="relative mx-auto min-h-0 w-full max-w-[520px] flex-1 lg:max-w-none">
            {can3D ? (
              <DigitalCore scrubRef={scrubRef} />
            ) : (
              <CoreFallback scrubRef={scrubRef} reduced={!!reduce} />
            )}
          </div>
          <p className="mt-2 text-center text-xs text-muted">
            {can3D
              ? "Scroll — the camera flies through the core as the film plays."
              : "Scroll — the core moves in 3D as the film plays."}
          </p>
        </div>
      </div>

      {/* Scrub progress UI — bar, stage dots, percentage, cue */}
      {!reduce && (
        <div className="absolute inset-x-0 bottom-0 z-20 px-5 pb-4 sm:px-8" aria-hidden="true">
          <div
            ref={cueRef}
            className="mb-3 flex items-center justify-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-muted uppercase"
          >
            {HERO_SCROLL_CUE} — the film plays as you scroll
            <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
          </div>
          <div className="mx-auto flex max-w-7xl items-center gap-3">
            <div className="flex items-center gap-2 sm:gap-3">
              {HERO_SCRUB_STAGES.map((stage, i) => (
                <button
                  key={stage.label}
                  ref={(el) => {
                    dotRefs.current[i] = el;
                  }}
                  type="button"
                  tabIndex={-1}
                  data-active={i === 0 ? "true" : "false"}
                  className="group flex items-center gap-2 rounded-full px-1 py-1"
                >
                  <span className="h-2 w-2 rounded-full bg-line transition-all duration-300 group-data-[active=true]:scale-125 group-data-[active=true]:bg-blue" />
                  <span className="hidden text-[11px] font-semibold tracking-[0.14em] text-muted uppercase transition-colors duration-300 group-data-[active=true]:text-blue sm:inline">
                    {String(i + 1).padStart(2, "0")} {stage.label}
                  </span>
                </button>
              ))}
            </div>
            <div className="relative h-[3px] min-w-0 flex-1 overflow-hidden rounded-full bg-line">
              <div
                ref={barRef}
                className="h-full w-full origin-left bg-gradient-to-r from-blue to-cyan"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
            <span
              ref={pctRef}
              className="w-9 text-right font-mono text-[11px] font-semibold text-blue"
            >
              00%
            </span>
          </div>
        </div>
      )}

      {/* Reduced-motion scroll cue */}
      {reduce && (
        <div className="relative flex justify-center pb-8" aria-hidden="true">
          <a
            href="/#intro"
            className="flex flex-col items-center gap-2 text-xs font-semibold tracking-[0.22em] text-muted uppercase transition-colors hover:text-blue"
          >
            {HERO_SCROLL_CUE}
            <ArrowDown className="h-4 w-4 animate-bounce" />
          </a>
        </div>
      )}
    </section>
  );
}
