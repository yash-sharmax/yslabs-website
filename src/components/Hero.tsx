"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/data";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Line({
  children,
  delay,
}: {
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      {/* ambient glow — slow drift, transform-only */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] size-[560px] animate-drift rounded-full bg-lime/[0.07] blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-line to-transparent"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-mute"
        >
          <span>
            <span className="text-lime">●</span>&nbsp;&nbsp;YS Labs — Indore,
            India
          </span>
          <span className="hidden sm:inline">Websites · Apps · AI Tools</span>
          <span className="hidden md:inline">Est. 2026</span>
        </motion.div>

        <h1 className="mt-8 font-display text-[clamp(2.9rem,9.5vw,8.5rem)] font-extrabold leading-[0.92] tracking-[-0.03em] text-paper">
          <Line delay={0.15}>We build websites,</Line>
          <Line delay={0.27}>
            apps &{" "}
            <em className="font-serif font-normal italic tracking-normal text-lime">
              AI tools
            </em>
          </Line>
          <Line delay={0.39}>
            for <span className="text-outline">real businesses.</span>
          </Line>
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
            className="max-w-xl text-base leading-relaxed text-mute sm:text-lg"
          >
            YS Labs is a small software team from Indore. We build practical
            tools — websites, billing &amp; attendance systems, and AI
            assistants — and we support what we build.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.15em] text-ink transition-transform duration-300 hover:scale-[1.04] active:scale-95"
            >
              Chat on WhatsApp
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-paper transition-colors duration-300 hover:border-lime hover:text-lime"
            >
              Explore our apps
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-20 md:grid-cols-4"
        >
          {[
            ["06", "Services, done properly"],
            ["04", "Live products"],
            ["24×7", "AI support on WhatsApp"],
            ["01", "Team that answers you"],
          ].map(([num, label]) => (
            <div
              key={label}
              className="group bg-panel px-5 py-5 transition-colors duration-300 hover:bg-panel-2"
            >
              <div className="font-display text-3xl font-extrabold text-paper transition-colors duration-300 group-hover:text-lime">
                {num}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
                {label}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.05 }}
          className="mt-10 flex justify-center"
          aria-hidden
        >
          <span className="flex animate-bob flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.25em] text-mute">
            Scroll
            <ArrowDown className="size-3.5 text-lime" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
