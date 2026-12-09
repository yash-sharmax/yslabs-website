/**
 * IglooMark — the YS hexagon mark rebuilt as SVG pieces (Igloo style).
 *
 * The mark is redrawn from public/ys-mark.png as flat geometry in the same
 * proportions: an off-white geometric Y on the left, a violet→indigo
 * geometric S on the right, inside a thin hexagon wireframe. On hover
 * (desktop) or tap (mobile) the pieces separate outward — like Igloo's
 * exploding ice blocks — revealing a purple glow core, constellation lines
 * and small HUD numbers. Pure SVG + CSS: transform and opacity only, no
 * mousemove listeners, no WebGL. The scroll journey feeds the same pieces
 * through the --journey CSS variable (written by ScrollEffects).
 *
 * prefers-reduced-motion: the mark stays assembled (see globals.css).
 */
"use client";

import { useState } from "react";

/* Hexagon wireframe segments — each carries its outward direction. */
const HEX_EDGES = [
  { d: "M150 25 L500 25", dx: 0, dy: -16 }, // top
  { d: "M500 25 L630 356", dx: 13, dy: -9 }, // top-right
  { d: "M630 356 L500 688", dx: 13, dy: 9 }, // bottom-right
  { d: "M500 688 L150 688", dx: 0, dy: 16 }, // bottom
  { d: "M150 688 L24 356", dx: -13, dy: 9 }, // bottom-left
  { d: "M24 356 L150 25", dx: -13, dy: -9 }, // top-left
];

/* Y pieces (off-white) — left arm, right arm, stem, detached left sliver. */
const Y_PIECES = [
  { points: "35,138 105,92 235,292 165,338", dx: -16, dy: -10 }, // left arm
  { points: "305,27 385,53 295,328 215,302", dx: 12, dy: -16 }, // right arm
  { points: "196,330 284,330 284,648 196,648", dx: 0, dy: 16 }, // stem
  { points: "20,232 90,190 90,465 20,428", dx: -20, dy: 0 }, // left sliver
];

/* S pieces (violet→indigo gradient) — top diagonal, middle bar, bottom diagonal. */
const S_PIECES = [
  { points: "355,295 545,75 613,133 423,353", dx: 14, dy: -14 }, // top
  { points: "355,295 600,295 600,395 355,395", dx: 18, dy: 0 }, // middle
  { points: "600,450 360,620 404,681 644,511", dx: 14, dy: 14 }, // bottom
];

/* Constellation nodes (Igloo-style numbers at the joints). */
const NODES = [
  { x: 120, y: 120, n: "24" },
  { x: 520, y: 120, n: "52" },
  { x: 120, y: 600, n: "78" },
  { x: 520, y: 600, n: "41" },
];
const CENTER = { x: 327, y: 356, n: "39" };

export default function IglooMark({ className = "" }: { className?: string }) {
  const [exploded, setExploded] = useState(false);

  return (
    <button
      type="button"
      id="igloo-mark"
      aria-pressed={exploded}
      aria-label="YS Labs mark — tap to explode the pieces apart"
      onClick={() => setExploded((v) => !v)}
      className={`igloo-mark group relative block cursor-pointer bg-transparent p-0 outline-none focus-visible:ring-2 focus-visible:ring-violet/70 focus-visible:ring-offset-4 focus-visible:ring-offset-ink ${
        exploded ? "exploded" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 654 712"
        className="block h-auto w-full"
        role="img"
        aria-label="YS Labs hexagon mark — Y and S"
      >
        <defs>
          <linearGradient id="igloo-s-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="55%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <radialGradient id="igloo-core-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#8b5cf6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* purple glow core — revealed when the pieces separate */}
        <circle className="core-glow" cx="327" cy="356" r="200" fill="url(#igloo-core-grad)" />

        {/* hexagon wireframe — six separate ice-block edges */}
        {HEX_EDGES.map((e, i) => (
          <path
            key={i}
            className="piece"
            d={e.d}
            fill="none"
            stroke="#9fb4c7"
            strokeWidth="1.5"
            strokeOpacity="0.55"
            style={{ "--dx": `${e.dx}px`, "--dy": `${e.dy}px` } as React.CSSProperties}
          />
        ))}

        {/* Y — off-white */}
        {Y_PIECES.map((p, i) => (
          <polygon
            key={i}
            className="piece"
            points={p.points}
            fill="#e9edef"
            style={{ "--dx": `${p.dx}px`, "--dy": `${p.dy}px` } as React.CSSProperties}
          />
        ))}

        {/* S — violet to indigo gradient */}
        {S_PIECES.map((p, i) => (
          <polygon
            key={i}
            className="piece"
            points={p.points}
            fill="url(#igloo-s-grad)"
            style={{ "--dx": `${p.dx}px`, "--dy": `${p.dy}px` } as React.CSSProperties}
          />
        ))}

        {/* constellation lines + numbers — visible when exploded */}
        <g className="constellation" stroke="#e9edef" strokeWidth="1" strokeOpacity="0.35">
          {NODES.map((n, i) => (
            <line key={i} x1={n.x} y1={n.y} x2={CENTER.x} y2={CENTER.y} />
          ))}
        </g>
        <g className="constellation" fontFamily="var(--font-jetbrains), monospace" fontSize="15" fill="#9fb4c7">
          {NODES.map((n, i) => (
            <text key={i} x={n.x + 10} y={n.y - 8}>
              {n.n}
            </text>
          ))}
          <text x={CENTER.x + 10} y={CENTER.y + 22}>
            {CENTER.n}
          </text>
        </g>
        <g className="constellation" fill="#e9edef">
          {[...NODES, CENTER].map((n, i) => (
            <circle key={i} cx={n.x} cy={n.y} r="3" fillOpacity="0.8" />
          ))}
        </g>
      </svg>

      {/* hint — fades once exploded */}
      <span
        className={`pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.3em] text-mute transition-opacity duration-500 ${
          exploded ? "opacity-0" : "opacity-70"
        }`}
      >
        Hover / tap the mark
      </span>
    </button>
  );
}
