/**
 * LogoIntro — the YS Labs logo animation (Step 1 of the v3 rebuild).
 *
 * The YS mark (public/ys-mark.png — processed from Yash's logo: transparent
 * background, black Y recoloured to off-white for the dark theme, purple/blue
 * S gradient kept as-is) assembles from two halves: the Y wipes in from the
 * left, the S from the right, then the "YS LABS" wordmark letters stagger
 * in. Fast: the whole intro finishes in ~1.4s. Transform and opacity only.
 *
 * Used by the site preloader. The same mark (without the intro) is rendered
 * by LogoMark for the nav / footer — plain img with a CSS-only hover
 * (scale + glow), no mouse tracking.
 */
"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function LogoIntro({ onDone }: { onDone?: () => void }) {
  const letters = ["Y", "S", " ", "L", "A", "B", "S"];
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
          initial={{ clipPath: "inset(0 100% 0 0)", x: -18, opacity: 0 }}
          animate={{ clipPath: "inset(0 54% 0 0)", x: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ys-mark.png" alt="" className="h-full w-full" draggable={false} />
        </motion.div>
        {/* S half — wipes in from the right */}
        <motion.div
          className="absolute inset-0"
          style={{ clipPath: "inset(0 0 0 46%)" }}
          initial={{ clipPath: "inset(0 0 0 100%)", x: 18, opacity: 0 }}
          animate={{ clipPath: "inset(0 0 0 46%)", x: 0, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ys-mark.png" alt="" className="h-full w-full" draggable={false} />
        </motion.div>
        {/* single purple glow flash once the mark is assembled — opacity only */}
        <motion.div
          className="pointer-events-none absolute -inset-8 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.5)_0%,transparent_65%)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.6, 0.25] }}
          transition={{ duration: 0.8, delay: 0.45, times: [0, 0.4, 1] }}
        />
      </div>

      {/* wordmark letters stagger in */}
      <div className="mt-8 flex overflow-hidden text-[clamp(30px,8vw,46px)] font-light tracking-[0.42em] text-[#e9edef]">
        {letters.map((ch, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.55 + i * 0.04, ease: EASE }}
          >
            {ch}
          </motion.span>
        ))}
      </div>

      <motion.div
        className="mt-6 h-px bg-gradient-to-r from-transparent via-[#8b5cf6] to-transparent"
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: "min(64vw,260px)", opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.9, ease: EASE }}
      />
      <motion.p
        className="mt-5 text-center font-mono text-xs uppercase tracking-[0.34em] text-[#9a97a3]"
        initial={{ y: 8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 1.0 }}
        onAnimationComplete={() => onDone?.()}
      >
        We build <span className="font-semibold text-[#a78bfa]">digital experiences</span>
      </motion.p>
    </div>
  );
}

/** Plain mark for nav / footer — CSS-only hover (scale + glow), no JS tracking. */
export function LogoMark({
  className = "h-9 w-auto",
}: {
  className?: string;
  // `interactive` kept for call-site compatibility; hover is CSS-only now.
  interactive?: boolean;
}) {
  return (
    <span className="group/logo relative block">
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-8 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.55)_0%,transparent_65%)] opacity-0 transition-opacity duration-300 group-hover/logo:opacity-100"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/ys-mark.png"
        alt="YS Labs"
        className={`relative transition-transform duration-300 group-hover/logo:scale-[1.06] ${className}`}
        draggable={false}
      />
    </span>
  );
}
