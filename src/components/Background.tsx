"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Background — the living backdrop of the whole site.
 * A blueprint grid that slowly pans, violet/indigo glow orbs that drift,
 * and a dark vignette so text stays readable. All motion is disabled when
 * the user prefers reduced motion.
 */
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
      {/* drifting glow orbs */}
      <motion.div
        className="absolute -top-32 right-[-8%] size-[540px] rounded-full bg-violet/[0.16] blur-[130px]"
        animate={
          reduce ? undefined : { x: [0, -60, 0], y: [0, 50, 0] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-[-10%] top-[38%] size-[460px] rounded-full bg-indigo/[0.13] blur-[130px]"
        animate={
          reduce ? undefined : { x: [0, 70, 0], y: [0, -40, 0] }
        }
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-12%] right-[22%] size-[420px] rounded-full bg-violet-bright/[0.1] blur-[120px]"
        animate={
          reduce ? undefined : { x: [0, -50, 0], y: [0, -60, 0] }
        }
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* vignette for readability */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(10,10,11,0.55)_100%)]" />
    </div>
  );
}
