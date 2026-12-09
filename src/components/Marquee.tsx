import { MARQUEE_ROW_1 } from "@/lib/content";

function Row({ items }: { items: string[] }) {
  const content = [...items, ...items];
  return (
    <div className="flex shrink-0 items-center">
      {content.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-2xl uppercase tracking-wide text-white sm:text-3xl">
            {item}
          </span>
          <span className="text-violet-bright" aria-hidden>
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

/** The site's single marquee strip — CSS-only, slow, pauses on hover. */
export default function Marquee() {
  return (
    <div className="mt-4 overflow-hidden border-y border-line sm:mt-8" aria-hidden>
      <div className="flex w-max animate-marquee bg-gradient-to-r from-violet via-[#7c4dff] to-indigo py-3 hover:[animation-play-state:paused]">
        <Row items={MARQUEE_ROW_1} />
        <Row items={MARQUEE_ROW_1} />
      </div>
    </div>
  );
}
