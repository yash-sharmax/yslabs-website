"use client";

import { useEffect } from "react";

/**
 * ScrollEffects — the ONE scroll listener for scroll-linked page state:
 * nav scrolled styling + the very subtle hero parallax on the background
 * layers. Passive, requestAnimationFrame-throttled, transform-only
 * (translateY via direct style writes, no React state, no re-renders).
 * No other scroll listeners are added by this file; the scroll progress
 * bar and back-to-top button keep their own pre-existing listeners.
 * Parallax is skipped under prefers-reduced-motion.
 */
export default function ScrollEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = document.getElementById("site-nav");
    const grid = document.getElementById("bg-grid");
    const orbs = document.getElementById("bg-orbs");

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
