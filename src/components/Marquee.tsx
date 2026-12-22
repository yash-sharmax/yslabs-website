import { MARQUEE_ITEMS } from "@/lib/data";

function Row({ items, outline = false }: { items: string[]; outline?: boolean }) {
  const content = [...items, ...items];
  return (
    <div className="flex shrink-0 items-center">
      {content.map((item, i) => (
        <span key={i} className="flex items-center">
          <span
            className={`whitespace-nowrap px-6 font-display text-2xl font-bold uppercase tracking-tight sm:text-3xl ${
              outline ? "text-outline" : ""
            }`}
          >
            {item}
          </span>
          <span className="text-lime" aria-hidden>
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="mt-16 overflow-hidden border-y border-line sm:mt-24" aria-hidden>
      <div className="flex w-max animate-marquee bg-lime py-3 text-ink">
        <Row items={MARQUEE_ITEMS} />
        <Row items={MARQUEE_ITEMS} />
      </div>
      <div className="flex w-max animate-marquee-rev bg-ink py-3">
        <Row items={["YS Labs", "Websites", "Apps", "AI Tools", "Indore"]} outline />
        <Row items={["YS Labs", "Websites", "Apps", "AI Tools", "Indore"]} outline />
      </div>
    </div>
  );
}
