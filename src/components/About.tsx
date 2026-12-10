"use client";

import { Check } from "lucide-react";
import {
  ABOUT_INDEX,
  ABOUT_LABEL,
  ABOUT_PARAGRAPHS,
  ABOUT_PROMISES,
  ABOUT_RUN_BY,
  ABOUT_TITLE,
} from "@/lib/content";
import { Reveal, SectionHead } from "./Reveal";

export default function About() {
  return (
    <section id="about" className="depth-room mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <SectionHead index={ABOUT_INDEX} label={ABOUT_LABEL} title={ABOUT_TITLE} />
          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-relaxed text-mute sm:text-lg">
              {ABOUT_PARAGRAPHS[0]}{" "}
              <span className="text-paper">Founded on precision.</span>{" "}
              <span className="text-violet-bright">Driven by impact.</span>
            </p>
            <p className="mt-4 text-base leading-relaxed text-mute sm:text-lg">
              {ABOUT_PARAGRAPHS[1]}
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col justify-center gap-3">
          {ABOUT_PROMISES.map((p, i) => (
            <Reveal key={p} delay={0.1 + i * 0.08} variant="pop">
              <div className="glass-panel group flex items-center gap-4 rounded-2xl border border-line px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/50 hover:shadow-[0_0_28px_rgba(139,92,246,0.18)]">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet to-indigo text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                  <Check className="size-4" strokeWidth={3} />
                </span>
                <span className="text-base font-semibold text-paper">{p}</span>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.4}>
            <p className="mt-4 px-1 font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-mute">
              {ABOUT_RUN_BY}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
