import { Shuffle } from "lucide-react";
import { SERVICES } from "@/lib/content";

/**
 * ServiceShuffle — replaces the old horizontal purple marquee strip.
 * The 6 real service names cycle in place, slot-machine style: one rolls
 * up and the next rolls in. CSS-only keyframes (transform only), purple
 * gradient kept, pauses on hover, frozen under prefers-reduced-motion
 * (the global rule ends the animation on the duplicated first item, so it
 * still reads "Website Development"). The separate "BUILT WITH" tech strip
 * is untouched. Decorative (aria-hidden) — the services are listed in
 * full in the Services section below.
 */
export default function ServiceShuffle() {
  // 7 slots: the 6 services + the first one repeated, so the loop from the
  // last slot back to the first is seamless (same word on screen).
  const items = [...SERVICES.map((s) => s.title), SERVICES[0].title];

  return (
    <div className="mt-4 overflow-hidden border-y border-line sm:mt-8" aria-hidden>
      <div className="flex items-center justify-center gap-3 bg-gradient-to-r from-violet via-[#7c4dff] to-indigo px-4">
        <span className="hidden font-mono text-[11px] uppercase tracking-[0.25em] text-white/85 md:block">
          What we do
        </span>
        <Shuffle className="size-4 shrink-0 text-white/85" />
        <div className="h-14 overflow-hidden sm:h-16">
          <div className="animate-shuffle-roll hover:[animation-play-state:paused]">
            {items.map((t, i) => (
              <div key={i} className="flex h-14 items-center justify-center sm:h-16">
                <span className="whitespace-nowrap font-display text-xl uppercase tracking-wide text-white sm:text-3xl">
                  {t}
                </span>
              </div>
            ))}
          </div>
        </div>
        <Shuffle className="size-4 shrink-0 text-white/85" />
      </div>
    </div>
  );
}
