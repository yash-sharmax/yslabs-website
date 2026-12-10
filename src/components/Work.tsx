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
          index="03"
          label="Our work"
          title={
            <>
              Tools we&apos;ve built.{" "}
              <em className="font-serif font-normal italic text-gradient">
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

        <div className="glass mt-12 overflow-hidden rounded-2xl">
          {WORK.map((w, i) => (
            <motion.a
              key={w.name}
              href={w.href}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className={`shine group relative block overflow-hidden border-line bg-ink/70 transition-colors duration-300 hover:bg-panel ${
                i > 0 ? "border-t" : ""
              }`}
            >
              {/* static diagonal glass streak on each row — fixed width, so
                  the band keeps a crisp diagonal edge on wide rows instead
                  of stretching into a faint wash (the container's ::before
                  sits behind the rows, so each row gets its own) */}
              <span
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 h-full w-[420px] max-w-full bg-[linear-gradient(115deg,rgba(255,255,255,0.10),rgba(255,255,255,0.03)_55%,transparent_80%)]"
              />
              {/* gradient wash slides in from the left on hover */}
              <span
                aria-hidden
                className="absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-s-violet/[0.22] via-s-indigo/[0.14] to-transparent transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
              <span
                aria-hidden
                className={`absolute inset-y-0 left-0 w-[3px] bg-gradient-s transition-opacity duration-300 ${
                  w.featured ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              />
              <span className="relative flex flex-col gap-4 px-6 py-7 sm:flex-row sm:items-center sm:gap-8 sm:px-8 sm:py-8">
                <span className="font-display text-5xl font-extrabold text-outline transition-all duration-300 group-hover:text-gradient group-hover:[-webkit-text-stroke:0px] sm:w-20 sm:shrink-0">
                  {w.index}
                </span>
                <span className="flex-1">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                    {w.category}
                  </span>
                  <span className="mt-2 block font-display text-3xl font-extrabold tracking-tight text-paper sm:text-4xl">
                    {w.name}
                    {w.version && (
                      <span className="ml-3 align-middle font-mono text-xs font-normal tracking-normal text-mute">
                        {w.version}
                      </span>
                    )}
                  </span>
                  <span className="mt-1 block font-serif text-xl italic text-paper/85">
                    {w.tagline}
                  </span>
                  <span className="mt-2 block max-w-md text-sm leading-relaxed text-mute">
                    {w.desc}
                  </span>
                </span>
                <span className="flex items-center gap-3">
                  <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-mute transition-colors group-hover:text-accent sm:block">
                    {w.featured ? "Visit YS Store" : "Open app"} →
                  </span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-paper transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                    <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </span>
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
