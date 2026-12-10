"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * useInViewOnce — fires once when the element enters the viewport.
 * IntersectionObserver only; no scroll listeners. Respects
 * prefers-reduced-motion (visible immediately).
 */
function useInViewOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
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

  return [ref, visible] as const;
}

/**
 * Reveal — a light scroll reveal: a plain CSS opacity + translate fade,
 * triggered once by an IntersectionObserver. No framer-motion, no blur,
 * no rotation — transform and opacity only. `delay` staggers items in a
 * grid so cards appear one by one. `variant="pop"` adds a slight scale
 * (0.96 -> 1) so content arrives from depth, like stepping closer;
 * "rise" is the plain fade-up.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  variant = "rise",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  variant?: "rise" | "pop";
}) {
  const [ref, visible] = useInViewOnce<HTMLDivElement>();
  const hidden =
    variant === "pop" ? "translateY(20px) scale(0.96)" : "translateY(16px)";

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) scale(1)" : hidden,
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/**
 * Wipe — a chapter transition: when a section enters the viewport, an
 * ink panel with a violet leading edge sweeps away to the right, revealing
 * the section beneath like a scene change. Transform only, fires once via
 * IntersectionObserver, pointer-events-none so it never blocks clicks.
 * The section's own staggered Reveals keep working underneath it.
 */
export function Wipe({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [ref, visible] = useInViewOnce<HTMLDivElement>();

  return (
    <div ref={ref} className={`relative ${className ?? ""}`}>
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 hidden border-l-2 border-violet/70 bg-ink lg:block"
        style={{
          transform: visible ? "translateX(101%)" : "translateX(0)",
          transition: "transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.05s",
        }}
      />
    </div>
  );
}

/**
 * SectionHead — a stronger entrance for section headers: the label line
 * slides up out of a clip while a violet rule grows in, then the heading
 * rises out of its own clip. Transform + opacity only, fires once.
 */
export function SectionHead({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title: ReactNode;
}) {
  const [ref, visible] = useInViewOnce<HTMLDivElement>();
  const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

  return (
    <div ref={ref}>
      {/* label line: growing rule + text rising out of a clip */}
      <div className="overflow-hidden pb-1">
        <div
          className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-violet-bright"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(120%)",
            transition: `opacity 0.5s ease, transform 0.6s ${ease}`,
          }}
        >
          <span
            aria-hidden
            className="h-px w-10 origin-left bg-violet"
            style={{
              transform: visible ? "scaleX(1)" : "scaleX(0)",
              transition: `transform 0.6s ${ease} 0.05s`,
            }}
          />
          [ {index} / {label} ]
        </div>
      </div>
      {/* heading: rises out of a clip, slightly after the label, growing
          from depth (0.96 -> 1) as it arrives. */}
      <div className="overflow-hidden pb-[0.08em]">
        <h2
          className="mt-5 font-display text-4xl uppercase leading-[0.95] tracking-[0.01em] text-paper sm:text-5xl lg:text-6xl"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0) scale(1)" : "translateY(28px) scale(0.96)",
            transition: `opacity 0.6s ease 0.1s, transform 0.7s ${ease} 0.1s`,
          }}
        >
          {title}
        </h2>
      </div>
    </div>
  );
}
