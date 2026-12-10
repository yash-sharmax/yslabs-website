"use client";

import { HOW_WE_WORK, HOW_WE_WORK_LABEL, HOW_WE_WORK_TITLE } from "@/lib/content";
import { Reveal } from "./Reveal";

/**
 * How We Work — an unnumbered strip (the [ 01 ]–[ 04 ] sections keep their
 * numbers). Four honest steps, no invented timelines or prices.
 */
export default function HowWeWork() {
  return (
    <section className="depth-room mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-violet-bright">
          [ {HOW_WE_WORK_LABEL} ]
        </div>
        <h2 className="mt-5 font-display text-4xl uppercase leading-[0.95] tracking-[0.01em] text-paper sm:text-5xl lg:text-6xl">
          {HOW_WE_WORK_TITLE}
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HOW_WE_WORK.map((step, i) => (
          <Reveal key={step.title} delay={i * 0.1} variant="pop" className="h-full">
            <div className="glass-panel shine-card group relative h-full overflow-hidden rounded-2xl p-6 transition-colors duration-300 hover:border-violet/60">
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-violet to-indigo transition-transform duration-500 group-hover:scale-x-100"
              />
              <span
                aria-hidden
                className="block size-2.5 rotate-45 bg-violet transition-transform duration-300 group-hover:rotate-[135deg] group-hover:bg-violet-bright"
              />
              <h3 className="mt-5 font-display text-2xl uppercase leading-tight tracking-wide text-paper">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">{step.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
