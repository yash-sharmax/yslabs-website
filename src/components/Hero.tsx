"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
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

/**
 * Hero — "The Mark". The real logo stands as a monument in the centre,
 * assembled from a soft fade/scale over a drifting violet→indigo
 * gradient mesh, with the thread dropping from it into the page.
 * Nothing here copies the previous editorial hero or the old v3.
 */
export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      {/* gradient mesh — the S-gradient, blown up and drifting */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-180px] h-[480px] w-[720px] -translate-x-1/2 animate-drift rounded-full bg-s-violet/[0.28] blur-[130px]" />
        <div className="absolute right-[8%] top-[320px] size-[380px] animate-drift-2 rounded-full bg-s-indigo/[0.32] blur-[110px]" />
        <div className="absolute left-[4%] top-[420px] size-[300px] animate-drift rounded-full bg-accent-2/[0.14] blur-[100px]" />
      </div>

      {/* animated grid patch — one small area, top-right (like the mockup) */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-[280px] w-[340px] sm:h-[380px] sm:w-[520px]"
      >
        <div className="grid-patch absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* the mark, centrepiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.05, ease: EASE }}
          className="relative mx-auto flex flex-col items-center"
        >
          <span
            aria-hidden
            className="absolute top-1/2 left-1/2 size-[300px] -translate-x-1/2 -translate-y-1/2 animate-glow rounded-full bg-s-violet/30 blur-[90px] sm:size-[380px]"
          />
          <Image
            src="/ys-mark.png"
            alt="YS Labs logo"
            width={239}
            height={260}
            className="relative h-[190px] w-auto drop-shadow-[0_0_45px_rgb(96_32_112/0.45)] sm:h-[260px]"
            priority
          />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.25em] text-mute"
          >
            <span>
              <span className="text-accent">◆</span>&nbsp;&nbsp;YS Labs —
              Indore, India
            </span>
            <span className="hidden text-line sm:inline">/</span>
            <span className="hidden sm:inline">Websites · Apps · AI Tools</span>
            <span className="hidden text-line md:inline">/</span>
            <span className="hidden md:inline">Est. 2026</span>
          </motion.div>
        </motion.div>

        <h1 className="mx-auto mt-10 max-w-5xl text-center font-display text-[clamp(2.6rem,8vw,6.8rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-paper">
          <Line delay={0.2}>We build websites,</Line>
          <Line delay={0.32}>
            apps &{" "}
            <span className="text-gradient">AI tools</span>
          </Line>
          <Line delay={0.44}>
            for <span className="text-outline">real businesses.</span>
          </Line>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
          className="mx-auto mt-8 max-w-xl text-center text-base leading-relaxed text-mute sm:text-lg"
        >
          YS Labs is a small software team from Indore. We build practical
          tools — websites, billing &amp; attendance systems, and AI
          assistants — and we support what we build.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.15em] text-ink transition-transform duration-300 hover:scale-[1.04] active:scale-95"
          >
            Chat on WhatsApp
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-paper transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            Explore our apps
            <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
        </motion.div>

        {/* spectrum strip — stats divided by gradient hairlines */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="glass shine mx-auto mt-14 grid max-w-4xl grid-cols-2 overflow-hidden rounded-2xl sm:mt-16 md:grid-cols-4"
        >
          {[
            ["06", "Services, done properly"],
            ["04", "Live products"],
            ["24×7", "AI support on WhatsApp"],
            ["01", "Team that answers you"],
          ].map(([num, label], i) => (
            <div
              key={label}
              className={`group relative px-5 py-5 transition-colors duration-300 hover:bg-panel-2 ${
                i > 0 ? "border-l border-line" : ""
              } ${i >= 2 ? "border-t border-line md:border-t-0" : ""} ${
                i === 2 ? "max-md:border-l-0" : ""
              }`}
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-[2px] bg-gradient-s opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="font-display text-3xl font-extrabold text-paper transition-colors duration-300 group-hover:text-gradient">
                {num}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
                {label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* the thread drops from the hero into the page */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-12 flex flex-col items-center gap-2"
          aria-hidden
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-mute">
            Scroll
          </span>
          <span className="relative h-14 w-px overflow-hidden bg-line">
            <span className="absolute inset-x-0 top-0 h-6 animate-bob bg-gradient-s" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
