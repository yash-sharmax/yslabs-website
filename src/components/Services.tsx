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

/**
 * Services — stacking cards ("ek ke upar ek chade"): each card is
 * position: sticky with an incremental top offset, so as you scroll the
 * next card climbs up and over the previous one. Pure CSS sticky (see
 * .stack-item in globals.css) — no JS scroll listeners, works on phones
 * too. Cards are full-width in the deck, so on sm+ screens the card lays
 * out horizontally (icon + title | description | tags + enquire).
 */
export default function Services() {
  return (
    <section id="services" className="depth-room-enter-only mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead index={SERVICES_INDEX} label={SERVICES_LABEL} title={SERVICES_TITLE} />
      <Reveal delay={0.1}>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-mute">
          {SERVICES_INTRO}
        </p>
      </Reveal>

      <div className="mt-12 flex flex-col gap-4">
        {SERVICES.map((s, i) => (
          <div
            key={s.title}
            className="stack-item w-full"
            style={{ top: `calc(80px + ${i * 22}px)` }}
          >
            <Reveal delay={Math.min(i * 0.08, 0.32)} variant="pop" className="h-full w-full">
              <div className="spot-card shine-card glass-strong group relative flex h-full w-full flex-col gap-5 overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:border-violet/70 hover:shadow-[0_24px_70px_-20px_rgba(139,92,246,0.55)] active:scale-[0.98] active:border-violet/60 sm:flex-row sm:items-center sm:gap-8 sm:p-7">
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-violet via-indigo to-cyan-400 transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-center gap-4 sm:w-72 sm:shrink-0">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-panel-2 text-violet-bright transition-all duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:border-violet/60 group-hover:text-white group-hover:shadow-[0_0_32px_rgba(139,92,246,0.6)]">
                    <s.icon className="size-6" strokeWidth={1.75} />
                  </span>
                  <div>
                    <span className="font-mono text-xs text-mute/70 transition-colors duration-300 group-hover:text-violet-bright">{s.index}</span>
                    <h3 className="font-display text-2xl uppercase leading-tight tracking-wide text-paper transition-colors duration-300 group-hover:text-white">
                      {s.title}
                    </h3>
                  </div>
                </div>
                <p className="flex-1 text-sm leading-relaxed text-mute">
                  {s.desc}
                </p>
                <div className="flex flex-col gap-3 sm:shrink-0 sm:items-end">
                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mute transition-colors duration-300 hover:border-violet/50 hover:text-violet-bright group-hover:border-violet/40"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-fit items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-mute transition-all duration-300 hover:gap-2.5 hover:text-violet-bright"
                  >
                    {SERVICES_ENQUIRE_LABEL}
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
