"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Reveal — a light scroll reveal: a plain CSS opacity + translate fade,
 * triggered once by an IntersectionObserver. No framer-motion, no blur,
 * no scale, no rotation — transform and opacity only.
 */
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
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(12px)",
        transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s`,
      }}
    >
      {children}
    </div>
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
      <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-violet-bright">
        [ {index} / {label} ]
      </div>
      <h2 className="mt-5 font-display text-4xl uppercase leading-[0.95] tracking-[0.01em] text-paper sm:text-5xl lg:text-6xl">
        {title}
      </h2>
    </Reveal>
  );
}
