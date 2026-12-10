"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { Reveal, SectionHead } from "./Reveal";

const PROMISES = [
  "Built for your workflow, not a template",
  "You own your data and your tool",
  "Fast, honest support on WhatsApp",
  "Clear pricing, no hidden costs",
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden border-y border-line bg-panel/40">
      {/* the mark as a watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 top-1/2 hidden -translate-y-1/2 opacity-[0.07] lg:block"
      >
        <Image
          src="/ys-mark.png"
          alt=""
          width={380}
          height={414}
          className="h-[420px] w-auto"
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <SectionHead
            index="05"
            label="About YS Labs"
            title={
              <>
                Small team.{" "}
                <em className="font-serif font-normal italic text-gradient">
                  Real support.
                </em>
              </>
            }
          />
          <Reveal delay={0.1}>
            <p className="mt-6 text-base leading-relaxed text-mute sm:text-lg">
              YS Labs is a small, student-led software team based in Indore,
              Madhya Pradesh. It is run by{" "}
              <span className="text-paper">Yash Sharma</span>, a BTech student
              at Medicaps University, who builds the software with AI
              assistance.
            </p>
            <p className="mt-4 text-base leading-relaxed text-mute sm:text-lg">
              We work mainly with local businesses and schools — the kind of
              places that still run on paper registers and phone calls. Our
              approach is simple: understand the actual work first, then build
              the smallest tool that does it well, and stay available when
              something needs fixing.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col justify-center gap-3">
          {PROMISES.map((p, i) => (
            <Reveal key={p} delay={0.1 + i * 0.06}>
              <div className="flex items-center gap-4 rounded-2xl border border-line bg-ink px-5 py-4 transition-colors duration-300 hover:border-accent/50">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-s text-paper">
                  <Check className="size-4" strokeWidth={3} />
                </span>
                <span className="font-display text-lg font-semibold text-paper">
                  {p}
                </span>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.4}>
            <p className="mt-4 px-1 font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-mute">
              Run by Yash Sharma — BTech, Medicaps University, Indore
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
