"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Background — the living backdrop of the whole site.
 * A blueprint grid that slowly pans, soft radial-gradient glows that drift
 * (no blur filter anywhere), animated blueprint lines — drawing lines, plus
 * markers, corner ticks, crosshairs, travelling scan lines and dimension
 * lines — and a dark vignette so text stays readable. All motion is
 * disabled when the user prefers reduced motion.
 */

const ORBS = [
  {
    className:
      "absolute -top-32 right-[-8%] size-[540px] bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.20)_0%,rgba(139,92,246,0.07)_45%,transparent_70%)]",
    animate: { x: [0, -60, 0], y: [0, 50, 0] },
    duration: 22,
  },
  {
    className:
      "absolute left-[-10%] top-[38%] size-[460px] bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.18)_0%,rgba(99,102,241,0.06)_45%,transparent_70%)]",
    animate: { x: [0, 70, 0], y: [0, -40, 0] },
    duration: 28,
  },
  {
    className:
      "absolute bottom-[-12%] right-[22%] size-[420px] bg-[radial-gradient(circle_at_center,rgba(167,139,250,0.16)_0%,rgba(167,139,250,0.05)_45%,transparent_70%)]",
    animate: { x: [0, -50, 0], y: [0, -60, 0] },
    duration: 32,
  },
];

/* thin lines that draw across the viewport, then fade and redraw */
const H_LINES = [
  { top: "16%", duration: 11, delay: 0 },
  { top: "47%", duration: 14, delay: 2.5 },
  { top: "82%", duration: 12, delay: 5 },
];
const V_LINES = [
  { left: "10%", duration: 13, delay: 1 },
  { left: "90%", duration: 15, delay: 3.5 },
];

/* plus markers at grid intersections, gently pulsing */
const PLUSSES = [
  { top: "22%", left: "8%", duration: 5 },
  { top: "64%", left: "14%", duration: 6.5 },
  { top: "30%", left: "86%", duration: 5.5 },
  { top: "74%", left: "90%", duration: 7 },
];

/* slowly rotating crosshairs */
const CROSSHAIRS = [
  { top: "38%", left: "6%", size: 72, duration: 48 },
  { top: "68%", left: "92%", size: 56, duration: 60 },
];

/* hairlines that travel vertically across the whole page */
const SCANS = [
  { duration: 18, delay: 0 },
  { duration: 26, delay: 9 },
];

/* dimension-style lines with end ticks, drawn once then breathing */
const DIM_LINES = [
  { top: "7%", left: "30%", width: "28%", drawDelay: 1.2 },
  { bottom: "6%", right: "24%", width: "22%", drawDelay: 2 },
];

const CORNERS = [
  "left-4 top-4 border-l-2 border-t-2",
  "right-4 top-4 border-r-2 border-t-2",
  "bottom-4 left-4 border-b-2 border-l-2",
  "bottom-4 right-4 border-b-2 border-r-2",
];

export default function Background() {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* panning blueprint grid */}
      <div
        className={`blueprint-grid absolute inset-0 ${
          reduce ? "" : "animate-grid-pan"
        }`}
      />
      {/* drifting glow orbs — soft radial gradients, no blur filter */}
      {ORBS.map((orb, i) => (
        <motion.div
          key={i}
          className={orb.className}
          animate={reduce ? undefined : orb.animate}
          transition={{ duration: orb.duration, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {!reduce && (
        <>
          {/* horizontal drawing lines */}
          {H_LINES.map((line, i) => (
            <motion.div
              key={`h-${i}`}
              className="absolute left-[6%] right-[6%] h-px bg-gradient-to-r from-transparent via-violet/40 to-transparent"
              style={{ top: line.top, transformOrigin: "left center" }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: [0, 1, 1, 0], opacity: [0, 0.8, 0.8, 0] }}
              transition={{
                duration: line.duration,
                delay: line.delay,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.4, 0.85, 1],
              }}
            />
          ))}
          {/* vertical drawing lines */}
          {V_LINES.map((line, i) => (
            <motion.div
              key={`v-${i}`}
              className="absolute bottom-[8%] top-[8%] w-px bg-gradient-to-b from-transparent via-violet/35 to-transparent"
              style={{ left: line.left, transformOrigin: "center top" }}
              initial={{ scaleY: 0, opacity: 0 }}
              animate={{ scaleY: [0, 1, 1, 0], opacity: [0, 0.8, 0.8, 0] }}
              transition={{
                duration: line.duration,
                delay: line.delay,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.4, 0.85, 1],
              }}
            />
          ))}
          {/* plus markers */}
          {PLUSSES.map((p, i) => (
            <motion.div
              key={`p-${i}`}
              className="absolute size-3.5"
              style={{ top: p.top, left: p.left }}
              animate={{ opacity: [0.15, 0.55, 0.15], scale: [0.9, 1.1, 0.9] }}
              transition={{ duration: p.duration, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-violet-bright/60" />
              <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-violet-bright/60" />
            </motion.div>
          ))}
          {/* corner ticks */}
          {CORNERS.map((c, i) => (
            <motion.div
              key={`c-${i}`}
              className={`absolute size-5 border-violet/50 ${c}`}
              animate={{ opacity: [0.25, 0.6, 0.25] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.7 }}
            />
          ))}
          {/* rotating crosshairs */}
          {CROSSHAIRS.map((c, i) => (
            <motion.div
              key={`x-${i}`}
              className="absolute"
              style={{ top: c.top, left: c.left, width: c.size, height: c.size }}
              animate={{ rotate: 360 }}
              transition={{ duration: c.duration, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute inset-0 rounded-full border border-violet/25" />
              <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-violet/25" />
              <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-violet/25" />
              <span className="absolute left-1/2 top-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-bright/60" />
            </motion.div>
          ))}
          {/* travelling scan lines */}
          {SCANS.map((s, i) => (
            <motion.div
              key={`s-${i}`}
              className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet/30 to-transparent"
              initial={{ y: "-10vh", opacity: 0 }}
              animate={{ y: "110vh", opacity: [0, 0.9, 0.9, 0] }}
              transition={{
                duration: s.duration,
                delay: s.delay,
                repeat: Infinity,
                ease: "linear",
                times: [0, 0.15, 0.85, 1],
              }}
            />
          ))}
          {/* dimension lines with end ticks */}
          {DIM_LINES.map((d, i) => (
            <motion.div
              key={`d-${i}`}
              className="absolute h-px bg-violet/40"
              style={{ top: d.top, bottom: d.bottom, left: d.left, right: d.right, width: d.width }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1, opacity: [0.35, 0.6, 0.35] }}
              transition={{
                scaleX: { duration: 2, delay: d.drawDelay, ease: "easeInOut" },
                opacity: { duration: 6, delay: d.drawDelay + 2, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              <span className="absolute -left-px top-1/2 h-2 w-px -translate-y-1/2 bg-violet/60" />
              <span className="absolute -right-px top-1/2 h-2 w-px -translate-y-1/2 bg-violet/60" />
            </motion.div>
          ))}
        </>
      )}

      {/* vignette for readability */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(10,10,11,0.55)_100%)]" />
    </div>
  );
}
