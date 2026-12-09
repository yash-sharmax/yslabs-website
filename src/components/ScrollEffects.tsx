"use client";

import { useEffect } from "react";

/**
 * ScrollEffects — the ONE scroll listener for scroll-linked page state:
 * nav scrolled styling + the very subtle hero parallax on the background
 * layers + the scroll-journey hero (pinned hero scales down and fades as
 * the content wrapper slides up over it, like a camera pulling away).
 * Passive, requestAnimationFrame-throttled, transform + opacity only
 * (direct style writes, no React state, no re-renders). No other scroll
 * listeners are added by this file; the scroll progress bar and
 * back-to-top button keep their own pre-existing listeners, and chapter
 * highlighting uses an IntersectionObserver in ChapterNav.
 *
 * The journey only runs when the pin is active (desktop, tall viewport —
 * same media query as the pin CSS in globals.css); otherwise the hero is
 * left exactly as it is. Parallax and the journey are skipped under
 * prefers-reduced-motion.
 */
const PIN_MEDIA = "(min-width: 1024px) and (min-height: 940px)";

export default function ScrollEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pinMedia = window.matchMedia(PIN_MEDIA);
    const nav = document.getElementById("site-nav");
    const grid = document.getElementById("bg-grid");
    const orbs = document.getElementById("bg-orbs");
    const track = document.getElementById("hero-pin");
    const stage = document.getElementById("hero-stage");
    const pillars = document.getElementById("hero-pillars");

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
        // Hero pillar cards rise very slightly against the scroll, like
        // they float a touch slower than the page. Capped at 20px.
        if (pillars)
          pillars.style.transform = `translate3d(0, ${(-Math.min(y * 0.05, 20)).toFixed(1)}px, 0)`;
        // Journey: while the hero is pinned (track is 145vh, viewport is
        // 100vh, so the pin lasts 45vh of scroll), the hero pulls back —
        // scales down slightly, drifts up a touch, and fades — as the next
        // chapter slides up over it.
        if (pinMedia.matches && track && stage) {
          const span = Math.max(1, track.offsetHeight - window.innerHeight);
          const p = Math.min(1, Math.max(0, y / span));
          stage.style.transform = `translate3d(0, ${(-24 * p).toFixed(1)}px, 0) scale(${(1 - 0.06 * p).toFixed(3)})`;
          stage.style.opacity = (1 - 0.65 * p).toFixed(3);
        } else if (stage) {
          stage.style.transform = "";
          stage.style.opacity = "";
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
