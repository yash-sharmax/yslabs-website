"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { WORK } from "@/lib/data";
import { Reveal, SectionHead } from "./Reveal";

export default function Work() {
  return (
    <section id="work" className="border-y border-line bg-panel/40">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHead
          index="02"
          label="Our work"
          title={
            <>
              Tools we&apos;ve built.{" "}
              <em className="font-serif font-semibold italic text-lime">
                Live today.
              </em>
            </>
          }
        />
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-mute">
            Apps we built and run ourselves. Try them — they are live.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {WORK.map((w, i) => (
            <motion.a
              key={w.name}
              href={w.href}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-line bg-panel transition-all duration-300 hover:-translate-y-1 hover:border-lime/60 hover:shadow-[0_24px_44px_-20px_rgba(116,173,0,0.45)]"
            >
              <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-panel-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.thumb} alt={`${w.name} — live product screenshot`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]" />
                <span className="absolute left-4 top-4 rounded-full bg-lime px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink">Live</span>
              </div>
              <div className="p-7 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-lime">
                    {w.index} — {w.category}
                  </div>
                  <h3 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-paper sm:text-4xl">
                    {w.name}
                    {w.version && (
                      <span className="ml-3 align-middle font-mono text-xs font-normal tracking-normal text-mute">
                        {w.version}
                      </span>
                    )}
                  </h3>
                  <p className="mt-1 font-serif text-xl font-medium italic text-paper/85">
                    {w.tagline}
                  </p>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-paper transition-all duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                  <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-mute">
                {w.desc}
              </p>
              <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-mute transition-colors group-hover:text-lime">
                Open live product →
              </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
