"use client";

import { ArrowUpRight } from "lucide-react";
import {
  SERVICES,
  SERVICES_ENQUIRE_LABEL,
  SERVICES_INDEX,
  SERVICES_INTRO,
  SERVICES_LABEL,
  SERVICES_TITLE,
  WHATSAPP_URL,
} from "@/lib/content";
import { Reveal, SectionHead } from "./Reveal";
import TiltCard from "./TiltCard";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead index={SERVICES_INDEX} label={SERVICES_LABEL} title={SERVICES_TITLE} />
      <Reveal delay={0.1}>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-mute">
          {SERVICES_INTRO}
        </p>
      </Reveal>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.title} delay={(i % 3) * 0.08} className="h-full">
            <TiltCard className="glass-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-colors duration-300 hover:border-violet/60 sm:p-7">
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-violet to-indigo transition-transform duration-500 group-hover:scale-x-100"
              />
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-xl border border-line bg-panel-2 text-violet-bright transition-all duration-300 group-hover:rotate-6 group-hover:border-violet/50 group-hover:text-white group-hover:shadow-[0_0_24px_rgba(139,92,246,0.45)]">
                  <s.icon className="size-6" strokeWidth={1.75} />
                </span>
                <span className="font-mono text-xs text-mute/70">{s.index}</span>
              </div>
              <h3 className="mt-6 font-display text-2xl uppercase leading-tight tracking-wide text-paper">
                {s.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-mute">{s.desc}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mute transition-colors duration-300 hover:border-violet/50 hover:text-violet-bright"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex w-fit items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-mute transition-all duration-300 hover:gap-2.5 hover:text-violet-bright"
              >
                {SERVICES_ENQUIRE_LABEL}
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
