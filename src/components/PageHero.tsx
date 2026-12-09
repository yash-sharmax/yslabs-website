import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** Top band for sub-pages: eyebrow + bold Sora title + description. */
export default function PageHero({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: ReactNode;
  desc?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-mist pt-[72px]">
      <div className="bg-grid-light absolute inset-0" aria-hidden="true" />
      <div className="glow-blue absolute -top-24 right-0 h-[320px] w-[320px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-blue uppercase">
            <span className="h-px w-8 bg-blue" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl leading-tight font-bold tracking-tight text-balance text-ink sm:text-5xl">
            {title}
          </h1>
          {desc ? (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{desc}</p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
