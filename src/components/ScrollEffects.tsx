"use client";

import { useEffect } from "react";

/**
 * ScrollEffects — the ONE scroll listener for scroll-linked page state:
 * nav scrolled styling, the very subtle hero parallax on the background
 * layers, and the Igloo scroll journey on the hero mark. Passive,
 * requestAnimationFrame-throttled, transform-only (translate/scale via
 * direct style writes, no React state, no re-renders). No other scroll
 * listeners are added by this file; the scroll progress bar and back-to-top
 * button keep their own pre-existing listeners. Parallax and the journey
 * are skipped under prefers-reduced-motion.
 *
 * Journey: over the first ~600px of scroll the mark drifts up slower than
 * the page and shrinks slightly (camera-flight feel), its pieces drift a
 * little further apart via the --journey CSS variable (see globals.css),
 * and the hero copy fades out into the About section.
 */
export default function ScrollEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = document.getElementById("site-nav");
    const grid = document.getElementById("bg-grid");
    const orbs = document.getElementById("bg-orbs");
    const markWrap = document.getElementById("igloo-mark-wrap");
    const mark = document.getElementById("igloo-mark");
    const heroFade = document.getElementById("igloo-hero-fade");

    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      if (nav) nav.classList.toggle("is-scrolled", y > 24);
      if (!reduce) {
        // Parallax: background drifts down slower than the page, so the
        // content feels like it floats over it. Tiny rates, hard caps.
        if (grid) grid.style.transform = `translate3d(0, ${Math.min(y * 0.02, 24)}px, 0)`;
        if (orbs) orbs.style.transform = `translate3d(0, ${Math.min(y * 0.06, 48)}px, 0)`;
        // Igloo journey: 0 at the top, 1 after ~600px of scroll.
        const p = Math.min(y / 600, 1);
        if (markWrap) {
          markWrap.style.transform = `translate3d(0, ${(-p * 56).toFixed(1)}px, 0) scale(${(1 - p * 0.14).toFixed(3)})`;
        }
        if (mark) mark.style.setProperty("--journey", p.toFixed(3));
        if (heroFade) heroFade.style.opacity = Math.max(1 - p * 1.6, 0).toFixed(3);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
