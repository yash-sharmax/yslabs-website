"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const variants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      custom={delay}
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
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
        <span>{index}</span>
        <span className="h-[2px] w-10 bg-gradient-s" aria-hidden />
        <span>{label}</span>
      </div>
      <h2 className="mt-5 font-display text-4xl font-bold leading-[0.95] tracking-[-0.02em] text-paper sm:text-5xl lg:text-6xl">
        {title}
      </h2>
    </Reveal>
  );
}
