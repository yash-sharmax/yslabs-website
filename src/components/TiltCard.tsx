"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

/**
 * TiltCard — 3D tilt following the cursor + a violet spotlight that tracks
 * the mouse + a lift on hover. Used for service, work, pillar and contact
 * cards. Disabled (plain div) when the user prefers reduced motion.
 */
export default function TiltCard({
  children,
  className = "",
  maxTilt = 6,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 180, damping: 18, mass: 0.5 });
  const sry = useSpring(ry, { stiffness: 180, damping: 18, mass: 0.5 });

  if (reduce) {
    return <div className={`spot-card ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={`spot-card ${className}`}
      style={{
        rotateX: srx,
        rotateY: sry,
        transformPerspective: 900,
      }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        ry.set((px - 0.5) * maxTilt * 2);
        rx.set((0.5 - py) * maxTilt * 2);
      }}
      onMouseLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
