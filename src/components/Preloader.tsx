"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LogoIntro } from "./LogoIntro";

/**
 * Preloader — fast logo intro, then a quick fade out. The whole intro is
 * done in ~1.5s max (safety timer); click skips it. Reduced motion skips
 * it instantly. No curtain lift, no looping glow.
 */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
    setVisible(false);
  }, [onDone]);

  useEffect(() => {
    if (reduce) {
      finish();
      return;
    }
    const safety = setTimeout(finish, 1500);
    return () => clearTimeout(safety);
  }, [reduce, finish]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex cursor-pointer flex-col items-center justify-center bg-ink"
      onClick={finish}
      role="button"
      aria-label="Skip intro"
    >
      <LogoIntro onDone={() => setTimeout(finish, 150)} />
      {/* progress hairline — fast, matches the 1.5s intro */}
      <motion.div
        className="absolute bottom-10 h-px bg-gradient-to-r from-transparent via-violet to-transparent"
        initial={{ width: 0 }}
        animate={{ width: "min(60vw, 240px)" }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
      />
      <span className="absolute bottom-14 font-mono text-[10px] uppercase tracking-[0.3em] text-mute">
        Loading experience
      </span>
    </div>
  );
}
