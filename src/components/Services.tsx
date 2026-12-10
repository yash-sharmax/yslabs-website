"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/data";
import { Reveal, SectionHead } from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead
        index="02"
        label="What we do"
        title={
          <>
            Six services.{" "}
            <em className="font-serif font-normal italic text-gradient">
              Done properly.
            </em>
          </>
        }
      />
      <Reveal delay={0.1}>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-mute">
          No jargon, no hidden costs. Pick what your business needs — we build
          it, set it up, and stay on WhatsApp when you need us.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <motion.article
            key={s.title}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -6 }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-panel p-6 transition-colors duration-300 hover:border-accent/60 sm:p-7"
          >
            {/* gradient top line, grows on hover */}
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-s transition-transform duration-500 group-hover:scale-x-100"
            />
            {/* gradient mesh glow on the feature card */}
            {i === 0 && (
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-s-violet/30 blur-[70px] transition-opacity duration-500 group-hover:opacity-100"
              />
            )}
            <div className="relative flex items-start justify-between">
              <span className="grid size-12 place-items-center rounded-xl border border-line bg-panel-2 text-accent transition-all duration-300 group-hover:rotate-6 group-hover:border-accent/50">
                <s.icon className="size-6" strokeWidth={1.75} />
              </span>
              <span className="font-mono text-xs text-mute/70">{s.index}</span>
            </div>
            <h3 className="relative mt-6 font-display text-2xl font-bold leading-tight tracking-tight text-paper">
              {s.title}
            </h3>
            <p className="relative mt-3 flex-1 text-sm leading-relaxed text-mute">
              {s.desc}
            </p>
            <div className="relative mt-6 flex flex-wrap gap-2">
              {s.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mute"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="relative mt-6 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-mute transition-colors group-hover:text-accent">
              Enquire
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
