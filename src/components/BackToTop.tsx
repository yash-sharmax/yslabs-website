"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { BACK_TO_TOP_LABEL } from "@/lib/content";

type LenisLike = { scrollTo: (target: number, opts?: object) => void };

/** Back-to-top button — appears after scrolling down, smooth-scrolls via Lenis. */
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTop = () => {
    const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label={BACK_TO_TOP_LABEL}
          title={BACK_TO_TOP_LABEL}
          onClick={goTop}
          className="fixed bottom-6 right-6 z-[75] grid size-11 place-items-center rounded-full border border-violet/50 bg-panel/90 text-violet-bright backdrop-blur-md transition-colors duration-300 hover:border-violet hover:bg-violet hover:text-white"
          style={{ boxShadow: "0 0 24px rgba(139,92,246,0.35)" }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3 }}
        >
          <ArrowUp className="size-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
