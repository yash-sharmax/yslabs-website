"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { BACK_TO_TOP_LABEL } from "@/lib/content";

/** Back-to-top button — appears after scrolling down, native smooth scroll. */
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label={BACK_TO_TOP_LABEL}
      title={BACK_TO_TOP_LABEL}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 right-6 z-[75] grid size-11 place-items-center rounded-full border border-violet/50 bg-panel/90 text-violet-bright backdrop-blur-md transition-all duration-300 hover:border-violet hover:bg-violet hover:text-white ${
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
      style={{ boxShadow: "0 0 24px rgba(139,92,246,0.35)" }}
    >
      <ArrowUp className="size-5" />
    </button>
  );
}
