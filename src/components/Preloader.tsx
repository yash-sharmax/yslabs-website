"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LogoIntro } from "./LogoIntro";

/**
 * Preloader — full-screen LogoIntro, then a curtain lifts to reveal the
 * hero. Click skips it. Reduced motion skips it instantly. A safety timer
 * guarantees the intro never traps the visitor.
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
    const safety = setTimeout(finish, 5000);
    return () => clearTimeout(safety);
  }, [reduce, finish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[90] flex cursor-pointer flex-col items-center justify-center bg-ink"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          onClick={finish}
          role="button"
          aria-label="Skip intro"
        >
          <LogoIntro onDone={() => setTimeout(finish, 420)} />
          {/* progress hairline */}
          <motion.div
            className="absolute bottom-10 h-px bg-gradient-to-r from-transparent via-violet to-transparent"
            initial={{ width: 0 }}
            animate={{ width: "min(60vw, 240px)" }}
            transition={{ duration: 2.4, ease: "easeInOut" }}
          />
          <span className="absolute bottom-14 font-mono text-[10px] uppercase tracking-[0.3em] text-mute">
            Loading experience
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
