"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* Reveal with a safety fallback: content must never stay invisible
   (direct anchor load, fast scroll, IO quirks). If the element is
   in/near the viewport on mount or after a short wait, show it. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 1.15 && r.bottom > -80) setShow(true);
    };
    check();
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setShow(true)),
      { threshold: 0.05, rootMargin: "0px 0px -24px 0px" },
    );
    io.observe(el);
    const t1 = setTimeout(check, 350);
    const t2 = setTimeout(check, 1200);
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      io.disconnect();
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("scroll", check);
    };
  }, []);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 18 }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title: ReactNode;
}) {
  return (
    <Reveal>
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-lime">
        <span>{index}</span>
        <span className="h-px w-10 bg-lime/60" aria-hidden />
        <span>{label}</span>
      </div>
      <h2 className="mt-5 font-display text-4xl font-bold leading-[0.95] tracking-[-0.02em] text-paper sm:text-5xl lg:text-6xl">
        {title}
      </h2>
    </Reveal>
  );
}
