"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  /** Real 3D depth entrance (rotateX on a perspective plane). Set false for a flat fade. */
  depth?: boolean;
  className?: string;
};

/**
 * Fade + rise on scroll into view, with a subtle real 3D depth tilt
 * (rotateX on a 1000px perspective plane). Fires once. Transform and
 * opacity only. Disabled under reduced motion.
 */
export default function Reveal({ children, delay = 0, y = 28, depth = true, className }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      style={{ transformPerspective: 1000 }}
      initial={{ opacity: 0, y, rotateX: depth ? 9 : 0 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
