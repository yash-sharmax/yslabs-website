"use client";

import { useEffect } from "react";

/**
 * ScrollEffects — the ONE scroll listener for scroll-linked page state:
 * nav scrolled styling + the very subtle hero parallax on the background
 * layers + the scroll-journey hero (pinned hero scales down and fades as
 * the content wrapper slides up over it, like a camera pulling away) +
 * the "going inside" depth cues: the hero recedes on every viewport, the
 * blueprint grid zooms (1 -> 1.16) as you descend (like sinking into the
 * blueprint), and the chapter rail's depth meter fills with page progress.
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
    const depthFill = document.getElementById("chapter-depth-fill");
    const depthLabel = document.getElementById("chapter-depth-label");

    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      if (nav) nav.classList.toggle("is-scrolled", y > 24);
      if (!reduce) {
        // Page progress (0 -> 1) — drives the background zoom and the
        // chapter rail's depth meter.
        const max = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        const pageP = Math.min(1, Math.max(0, y / max));
        // Parallax: background drifts down slower than the page, so the
        // content feels like it floats over it. The blueprint grid also
        // zooms (1 -> 1.16) as you descend — like sinking into the
        // blueprint. The zoom is large enough to be felt (the 1.05 it
        // replaced read as static); the -inset-12 bleed on the grid
        // layer still covers the edges at full zoom. Tiny rates otherwise,
        // hard caps.
        if (grid)
          grid.style.transform = `translate3d(0, ${Math.min(y * 0.05, 56)}px, 0) scale(${(1 + 0.16 * pageP).toFixed(3)})`;
        if (orbs) orbs.style.transform = `translate3d(0, ${Math.min(y * 0.09, 64)}px, 0)`;
        // Hero pillar cards rise very slightly against the scroll, like
        // they float a touch slower than the page. Capped at 20px.
        if (pillars)
          pillars.style.transform = `translate3d(0, ${(-Math.min(y * 0.05, 20)).toFixed(1)}px, 0)`;
        // Depth meter — the chapter rail's fill grows with page progress,
        // and the label shows how deep inside the site you are.
        if (depthFill) depthFill.style.transform = `scaleY(${pageP.toFixed(3)})`;
        if (depthLabel) {
          const txt = `${String(Math.round(pageP * 100)).padStart(2, "0")}%`;
          if (depthLabel.textContent !== txt) depthLabel.textContent = txt;
        }
        // Journey: while the hero is pinned (track is 145vh, viewport is
        // 100vh, so the pin lasts 45vh of scroll), the hero pulls back —
        // scales down slightly, drifts up a touch, and fades — as the next
        // chapter slides up over it. On every other viewport the hero
        // recedes the same way (gentler) as you scroll past it, so
        // leaving the hero always feels like the camera pulling away.
        if (pinMedia.matches && track && stage) {
          const span = Math.max(1, track.offsetHeight - window.innerHeight);
          const p = Math.min(1, Math.max(0, y / span));
          stage.style.transform = `translate3d(0, ${(-24 * p).toFixed(1)}px, 0) scale(${(1 - 0.06 * p).toFixed(3)})`;
          stage.style.opacity = (1 - 0.65 * p).toFixed(3);
        } else if (stage) {
          const rect = stage.getBoundingClientRect();
          const span = Math.max(1, rect.height - window.innerHeight * 0.35);
          const p = Math.min(1, Math.max(0, -rect.top / span));
          if (p <= 0) {
            stage.style.transform = "";
            stage.style.opacity = "";
          } else {
            stage.style.transform = `translate3d(0, ${(-16 * p).toFixed(1)}px, 0) scale(${(1 - 0.03 * p).toFixed(3)})`;
            stage.style.opacity = (1 - 0.55 * p).toFixed(3);
          }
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
