"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * The Thread: one continuous gradient line down the left edge of the
 * page (desktop only) that fills with the logo's S-gradient as you
 * scroll — the visual thread that ties the whole page to the mark.
 * Transform-only (scaleY), so it costs nothing on phones.
 */
export default function Thread() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });
  const dotTop = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-5 top-0 z-40 hidden h-full w-[3px] lg:block"
    >
      {/* faint track */}
      <div className="absolute inset-0 w-px bg-line" />
      {/* gradient fill, grows with scroll */}
      <motion.div
        className="absolute inset-x-0 top-0 h-full w-[3px] origin-top bg-gradient-s"
        style={{ scaleY: progress }}
      />
      {/* travelling glow dot at the fill's tip */}
      <motion.div
        className="absolute left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_16px_4px_rgb(192_132_252/0.55)]"
        style={{ top: dotTop }}
      />
    </div>
  );
}
