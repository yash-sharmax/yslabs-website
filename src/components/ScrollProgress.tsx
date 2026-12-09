"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Violet scroll progress bar pinned to the very top of the page. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-gradient-to-r from-violet via-violet-bright to-indigo"
      style={{ scaleX }}
    />
  );
}
