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

import { motion } from "framer-motion";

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
        {/* purple glow pulse once the mark is assembled */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.75, 0.28] }}
          transition={{ duration: 1.6, delay: 0.9, times: [0, 0.35, 1] }}
          style={{ filter: "drop-shadow(0 0 26px rgba(139,92,246,0.8))" }}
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

/** Plain mark for nav / footer (no intro animation). */
export function LogoMark({ className = "h-9 w-auto" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/ys-mark.png" alt="YS Labs" className={className} draggable={false} />;
}
