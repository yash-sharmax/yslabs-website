/**
 * LogoIntro — the YS Labs logo animation (Step 1 of the v3 rebuild).
 *
 * The YS mark (public/ys-mark.png — processed from Yash's logo: transparent
 * background, black Y recoloured to off-white for the dark theme, purple/blue
 * S gradient kept as-is) assembles from two halves: the Y wipes in from the
 * left, the S from the right, a purple glow pulses, a shine sweeps across,
 * then the "YS LABS" wordmark letters stagger in.
 *
 * Used by the site preloader. The same mark (without the intro) is rendered
 * by LogoMark for the nav / footer.
 */
"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function LogoIntro({ onDone }: { onDone?: () => void }) {
  const letters = ["Y", "S", " ", "L", "A", "B", "S"];
  return (
    <div
      className="relative flex flex-col items-center"
      role="img"
      aria-label="YS Labs logo animation"
    >
      <div className="relative w-[min(58vw,300px)] aspect-[654/712]">
        {/* Y half — wipes in from the left */}
        <motion.div
          className="absolute inset-0"
          style={{ clipPath: "inset(0 54% 0 0)" }}
          initial={{ clipPath: "inset(0 100% 0 0)", x: -26, opacity: 0 }}
          animate={{ clipPath: "inset(0 54% 0 0)", x: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ys-mark.png" alt="" className="h-full w-full" draggable={false} />
        </motion.div>
        {/* S half — wipes in from the right */}
        <motion.div
          className="absolute inset-0"
          style={{ clipPath: "inset(0 0 0 46%)" }}
          initial={{ clipPath: "inset(0 0 0 100%)", x: 26, opacity: 0 }}
          animate={{ clipPath: "inset(0 0 0 46%)", x: 0, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.12, ease: EASE }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ys-mark.png" alt="" className="h-full w-full" draggable={false} />
        </motion.div>
        {/* purple glow pulse once the mark is assembled — radial gradient, no blur filter */}
        <motion.div
          className="pointer-events-none absolute -inset-8 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.5)_0%,transparent_65%)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.75, 0.28] }}
          transition={{ duration: 1.6, delay: 0.9, times: [0, 0.35, 1] }}
        />
        {/* shine sweep */}
        <motion.div
          className="pointer-events-none absolute -inset-y-[10%] -inset-x-[30%] mix-blend-screen"
          style={{
            background:
              "linear-gradient(105deg, transparent 42%, rgba(255,255,255,0.55) 50%, transparent 58%)",
          }}
          initial={{ x: "-130%" }}
          animate={{ x: "130%" }}
          transition={{ duration: 1.1, delay: 1.05, ease: "easeInOut" }}
        />
      </div>

      {/* wordmark letters stagger in */}
      <div className="mt-8 flex overflow-hidden text-[clamp(30px,8vw,46px)] font-light tracking-[0.42em] text-[#f4f1ea]">
        {letters.map((ch, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.15 + i * 0.07, ease: EASE }}
          >
            {ch}
          </motion.span>
        ))}
      </div>

      <motion.div
        className="mt-6 h-px bg-gradient-to-r from-transparent via-[#8b5cf6] to-transparent"
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: "min(64vw,260px)", opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.75, ease: EASE }}
      />
      <motion.p
        className="mt-5 text-center font-mono text-xs uppercase tracking-[0.34em] text-[#9a97a3]"
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.95 }}
        onAnimationComplete={() => onDone?.()}
      >
        We build <span className="font-semibold text-[#a78bfa]">digital experiences</span>
      </motion.p>
    </div>
  );
}

/**
 * Plain mark for nav / footer. With `interactive`, hovering tilts the mark
 * toward the cursor, intensifies its violet glow and sweeps a shine across
 * it — the same hover feel as the logo-animation demo.
 */
export function LogoMark({
  className = "h-9 w-auto",
  interactive = false,
}: {
  className?: string;
  interactive?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [shineKey, setShineKey] = useState(0);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 220, damping: 16, mass: 0.4 });
  const sry = useSpring(ry, { stiffness: 220, damping: 16, mass: 0.4 });

  if (!interactive || reduce) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/ys-mark.png" alt="YS Labs" className={className} draggable={false} />;
  }

  return (
    <motion.div
      ref={ref}
      className="relative"
      style={{
        rotateX: srx,
        rotateY: sry,
        transformPerspective: 600,
      }}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        ry.set(px * 22);
        rx.set(-py * 22);
      }}
      onMouseEnter={() => {
        setHovered(true);
        setShineKey((k) => k + 1);
      }}
      onMouseLeave={() => {
        setHovered(false);
        rx.set(0);
        ry.set(0);
      }}
    >
      {/* hover glow — radial gradient, no blur filter */}
      <span
        aria-hidden
        className={`pointer-events-none absolute -inset-8 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.55)_0%,transparent_65%)] transition-opacity duration-300 ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
      />
      <span className="relative block overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ys-mark.png" alt="YS Labs" className={className} draggable={false} />
        {shineKey > 0 && (
          <motion.span
            key={shineKey}
            aria-hidden
            className="pointer-events-none absolute inset-y-[-10%] left-0 w-[45%] bg-gradient-to-r from-transparent via-white/50 to-transparent mix-blend-screen"
            initial={{ x: "-220%", skewX: -18 }}
            animate={{ x: "320%", skewX: -18 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
          />
        )}
      </span>
    </motion.div>
  );
}
