"use client";

import { ArrowUpRight } from "lucide-react";
import { WORK, WORK_INDEX, WORK_INTRO, WORK_LABEL, WORK_TITLE } from "@/lib/content";
import { Reveal, SectionHead } from "./Reveal";

export default function Work() {
  return (
    <section id="work" className="depth-room border-y border-line bg-panel/40">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHead index={WORK_INDEX} label={WORK_LABEL} title={WORK_TITLE} />
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-mute">
            {WORK_INTRO}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {WORK.map((w, i) => (
            <Reveal key={w.name} delay={i * 0.12} variant="pop" className="h-full">
              <div
                className={`spot-card shine-card group relative h-full overflow-hidden rounded-2xl border p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.07)] transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
                  w.featured
                    ? "glass-featured border-violet/50 hover:border-violet"
                    : "glass-panel border-line hover:border-violet/60"
                }`}
              >
                <a href={w.href} className="block" aria-label={`${w.name} — ${w.cta}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-violet-bright">
                        {w.index} — {w.category}
                      </div>
                      <h3 className="mt-3 font-display text-3xl uppercase tracking-wide text-paper transition-colors duration-300 group-hover:text-violet-bright sm:text-4xl">
                        {w.name}
                        {w.version && (
                          <span className="ml-3 align-middle font-mono text-xs font-normal tracking-normal text-mute">
                            {w.version}
                          </span>
                        )}
                      </h3>
                      <p className="mt-1 text-lg italic text-paper/85">{w.tagline}</p>
                    </div>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-paper transition-all duration-300 group-hover:rotate-45 group-hover:border-violet group-hover:bg-violet group-hover:text-white group-hover:shadow-[0_0_24px_rgba(139,92,246,0.6)]">
                      <ArrowUpRight className="size-5" />
                    </span>
                  </div>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-mute">
                    {w.desc}
                  </p>
                  <div className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-mute transition-colors group-hover:text-violet-bright">
                    {w.cta} →
                  </div>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
