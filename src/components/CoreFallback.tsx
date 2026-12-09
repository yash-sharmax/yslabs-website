"use client";

import { useEffect, useRef } from "react";
import type { ScrubState } from "./Hero";

type ScrubRef = React.MutableRefObject<ScrubState>;

const NODE_POINTS: { x: number; y: number; r: number }[] = [
  { x: 96, y: 120, r: 7 },
  { x: 392, y: 140, r: 7 },
  { x: 408, y: 330, r: 7 },
  { x: 120, y: 356, r: 7 },
  { x: 240, y: 66, r: 6 },
];

/**
 * Lightweight SVG fallback for the hero 3D core (mobile / touch devices,
 * no WebGL, prefers-reduced-motion). It gets the SAME scroll scrub as the
 * WebGL core: an rAF loop reads the shared scrub progress and drives real
 * CSS 3D transforms (rotate / translateZ / scale) on the SVG pieces —
 * transform + opacity only, no canvas, no JavaScript animation loop
 * beyond one cheap rAF that pauses off-screen.
 */
export default function CoreFallback({
  scrubRef,
  reduced,
}: {
  scrubRef: ScrubRef;
  reduced: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<SVGGElement>(null);
  const coreRef = useRef<SVGGElement>(null);
  const panelLRef = useRef<SVGGElement>(null);
  const panelRRef = useRef<SVGGElement>(null);
  const linesRef = useRef<SVGGElement>(null);
  const nodeRefs = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    if (!root) return;
    let raf = 0;
    let running = false;
    let visible = true;

    const tick = (now: number) => {
      if (!running) return;
      const t = now / 1000;
      const p = Math.min(1, Math.max(0, scrubRef.current.p));
      const sep = Math.sin(p * Math.PI);

      // orbit ring: slow idle spin + a half-turn across the scrub
      if (orbitRef.current) {
        orbitRef.current.style.transform = `rotate(${(t * 5 + p * 180).toFixed(2)}deg)`;
      }
      // core hexagon: flies toward the viewer, rotates and swells mid-scrub
      if (coreRef.current) {
        coreRef.current.style.transform = `translateZ(${(p * 70).toFixed(1)}px) rotate(${(p * 120).toFixed(1)}deg) scale(${(1.08 + 0.12 * sep).toFixed(3)}) translateY(${(Math.sin(t * 0.8) * 6).toFixed(1)}px)`;
      }
      // glass panels: separate outward in 3D depth, then reassemble
      if (panelLRef.current) {
        panelLRef.current.style.transform = `translateZ(${(sep * 60).toFixed(1)}px) translateX(${(-p * 36).toFixed(1)}px) rotateY(${(-p * 24).toFixed(1)}deg)`;
      }
      if (panelRRef.current) {
        panelRRef.current.style.transform = `translateZ(${(sep * 60).toFixed(1)}px) translateX(${(p * 36).toFixed(1)}px) rotateY(${(p * 24).toFixed(1)}deg)`;
      }
      // connecting lines brighten as the film advances
      if (linesRef.current) {
        linesRef.current.style.opacity = (0.6 + p * 0.4).toFixed(2);
      }
      // data nodes light up in sequence
      nodeRefs.current.forEach((circle, i) => {
        if (!circle) return;
        const threshold = (i + 1) / NODE_POINTS.length;
        const lit = Math.min(1, Math.max(0, (p - threshold + 0.16) / 0.16));
        circle.style.opacity = (0.35 + lit * 0.65).toFixed(2);
        circle.setAttribute("r", String(NODE_POINTS[i].r + lit * 2.5));
      });

      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!running && visible && !document.hidden) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.02 }
    );
    io.observe(root);
    const onVis = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVis);
    start();
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduced, scrubRef]);

  const origin = {
    transformBox: "fill-box",
    transformOrigin: "center",
  } as React.CSSProperties;

  return (
    <div
      ref={rootRef}
      className="relative mx-auto flex h-full w-full items-center justify-center"
      role="img"
      aria-label="Abstract digital core illustration"
    >
      <div className="glow-blue absolute inset-0" aria-hidden="true" />
      <div className="glow-cyan absolute inset-8" aria-hidden="true" />
      <svg
        viewBox="0 0 480 480"
        className="relative h-full w-full"
        style={{ perspective: "900px", transformStyle: "preserve-3d" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="coreGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
          <linearGradient id="coreGradSoft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* outer dashed orbit ring */}
        <g ref={orbitRef} style={origin}>
          <circle cx="240" cy="240" r="205" fill="none" stroke="#2563eb" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="3 9" />
          <circle cx="240" cy="35" r="5" fill="#2563eb" />
          <circle cx="445" cy="240" r="4" fill="#06b6d4" />
        </g>
        <circle cx="240" cy="240" r="168" fill="none" stroke="#2563eb" strokeOpacity="0.18" strokeWidth="1" />

        {/* connecting lines to nodes */}
        <g
          ref={linesRef}
          stroke="#2563eb"
          strokeOpacity="0.45"
          strokeWidth="1.25"
          strokeDasharray="6 6"
          className="animate-dash-flow"
        >
          <line x1="240" y1="240" x2="96" y2="120" />
          <line x1="240" y1="240" x2="392" y2="140" />
          <line x1="240" y1="240" x2="408" y2="330" />
          <line x1="240" y1="240" x2="120" y2="356" />
          <line x1="240" y1="240" x2="240" y2="66" />
        </g>

        {/* nodes */}
        <g fill="#2563eb">
          {NODE_POINTS.map((n, i) => (
            <circle
              key={i}
              ref={(el) => {
                nodeRefs.current[i] = el;
              }}
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill={i === 4 ? "#06b6d4" : "#2563eb"}
            />
          ))}
        </g>

        {/* glass panels */}
        <g ref={panelLRef} style={origin}>
          <rect x="52" y="196" width="86" height="58" rx="8" fill="#93c5fd" fillOpacity="0.18" stroke="#2563eb" strokeOpacity="0.35" />
        </g>
        <g ref={panelRRef} style={origin}>
          <rect x="348" y="228" width="86" height="58" rx="8" fill="#93c5fd" fillOpacity="0.18" stroke="#06b6d4" strokeOpacity="0.35" />
        </g>

        {/* core: hexagon + inner diamond */}
        <g ref={coreRef} style={origin}>
          <polygon
            points="240,150 318,195 318,285 240,330 162,285 162,195"
            fill="url(#coreGradSoft)"
            stroke="url(#coreGrad)"
            strokeWidth="2"
          />
          <polygon points="240,196 284,240 240,284 196,240" fill="url(#coreGrad)" />
          <circle cx="240" cy="240" r="10" fill="#ffffff" />
        </g>
      </svg>
    </div>
  );
}
