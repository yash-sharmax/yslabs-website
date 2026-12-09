import { TECH_MARQUEE_LABEL, TECH_STACK } from "@/lib/content";

/** Tech stack marquee — only technologies the team actually uses. */
export default function TechMarquee() {
  return (
    <section aria-label={TECH_MARQUEE_LABEL} className="overflow-hidden border-y border-line py-8">
      <p className="text-center font-mono text-[11px] uppercase tracking-[0.25em] text-mute">
        {TECH_MARQUEE_LABEL}
      </p>
      <div className="mt-5 flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((row) => (
          <div key={row} className="flex shrink-0 items-center" aria-hidden={row === 1}>
            {TECH_STACK.map((t) => (
              <span key={t} className="flex items-center">
                <span className="text-outline whitespace-nowrap px-6 font-display text-2xl uppercase tracking-wide sm:text-3xl">
                  {t}
                </span>
                <span className="text-violet-bright" aria-hidden>
                  ✦
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
