import { TECH_MARQUEE_LABEL, TECH_STACK } from "@/lib/content";
import { Reveal } from "./Reveal";

/** Tech stack — only technologies the team actually uses. Static wrap, no animation. */
export default function TechMarquee() {
  return (
    <section aria-label={TECH_MARQUEE_LABEL} className="overflow-hidden border-y border-line py-8">
      <Reveal>
      <p className="text-center font-mono text-[11px] uppercase tracking-[0.25em] text-mute">
        {TECH_MARQUEE_LABEL}
      </p>
      <div className="mx-auto mt-5 flex max-w-5xl flex-wrap items-center justify-center gap-x-2 gap-y-3 px-5">
        {TECH_STACK.map((t) => (
          <span key={t} className="flex items-center">
            <span className="text-outline whitespace-nowrap px-4 font-display text-2xl uppercase tracking-wide sm:text-3xl">
              {t}
            </span>
            <span className="text-violet-bright" aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </div>
      </Reveal>
    </section>
  );
}
