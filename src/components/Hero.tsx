"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CoreFallback from "./CoreFallback";
import {
  HERO_CTA_PRIMARY,
  HERO_CTA_SECONDARY,
  HERO_DESC,
  HERO_EYEBROW,
  HERO_SCROLL_CUE,
} from "@/lib/content";

const DigitalCore = dynamic(() => import("./DigitalCore"), { ssr: false });

/** Full-screen two-column hero. Right side: interactive 3D digital core. */
export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const dollyRef = useRef(0);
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

  // GSAP ScrollTrigger: camera dollies toward the core as you scroll.
  useEffect(() => {
    if (reduce || !heroRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.to(dollyRef, {
      current: 1,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
    const fade = contentRef.current
      ? gsap.to(contentRef.current, {
          opacity: 0.15,
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "70% top",
            scrub: true,
          },
        })
      : null;
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      fade?.scrollTrigger?.kill();
      fade?.kill();
    };
  }, [reduce]);

  const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
  const fadeUp = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: EASE },
        };

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-white pt-[72px]"
      aria-label="Introduction"
    >
      <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
      <div className="glow-blue absolute -top-32 right-0 h-[480px] w-[480px]" aria-hidden="true" />
      <div className="glow-cyan absolute bottom-0 left-0 h-[360px] w-[360px]" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pt-14 pb-20 sm:px-8 lg:min-h-[calc(100vh-72px)] lg:grid-cols-2 lg:gap-6 lg:pt-10 lg:pb-16">
        <div ref={contentRef} className="flex flex-col items-start gap-6">
          <motion.span
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-blue uppercase"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" aria-hidden="true" />
            {HERO_EYEBROW}
          </motion.span>

          <motion.h1
            {...fadeUp(0.1)}
            className="font-display text-[2.6rem] leading-[1.08] font-bold tracking-tight text-balance text-ink sm:text-6xl lg:text-[4.25rem]"
          >
            Technology That Moves{" "}
            <span className="bg-gradient-to-r from-blue to-cyan bg-clip-text text-transparent">
              Your Business
            </span>{" "}
            Forward.
          </motion.h1>

          <motion.p {...fadeUp(0.2)} className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {HERO_DESC}
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="flex flex-wrap items-center gap-3">
            <Link
              href="/#services"
              className="inline-flex items-center gap-2 rounded-full bg-blue px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue/25 transition-all hover:bg-blue-dark hover:shadow-xl hover:shadow-blue/30"
            >
              {HERO_CTA_PRIMARY}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:border-blue hover:text-blue"
            >
              {HERO_CTA_SECONDARY}
            </Link>
          </motion.div>

          <motion.p {...fadeUp(0.4)} className="text-xs font-medium tracking-wide text-muted">
            Based in Indore, India · Est. 2026
          </motion.p>
        </div>

        <motion.div
          {...fadeUp(0.25)}
          className="relative mx-auto w-full max-w-[560px] lg:max-w-none"
        >
          <div className="relative aspect-square w-full sm:aspect-[4/3] lg:aspect-square">
            {can3D ? <DigitalCore dollyRef={dollyRef} /> : <CoreFallback />}
          </div>
          <p className="mt-2 text-center text-xs text-muted">
            {can3D
              ? "Move your pointer — the core responds. Scroll to move closer."
              : "Interactive 3D core — a lightweight version is shown on this device."}
          </p>
        </motion.div>
      </div>

      <div className="relative hidden justify-center pb-8 lg:flex" aria-hidden="true">
        <a
          href="/#intro"
          className="flex flex-col items-center gap-2 text-xs font-semibold tracking-[0.22em] text-muted uppercase transition-colors hover:text-blue"
        >
          {HERO_SCROLL_CUE}
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
