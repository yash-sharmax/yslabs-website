import { MARQUEE_ITEMS } from "@/lib/data";

function Row({
  items,
  variant = "lime",
}: {
  items: string[];
  variant?: "lime" | "dark";
}) {
  const content = [...items, ...items];
  return (
    <div className="flex shrink-0 items-center">
      {content.map((item, i) => (
        <span key={i} className="flex items-center">
          <span
            className={`whitespace-nowrap px-5 font-display text-xl font-bold uppercase leading-none sm:px-7 sm:text-2xl ${
              variant === "dark"
                ? "text-outline tracking-[0.08em]"
                : "tracking-[0.02em]"
            }`}
          >
            {item}
          </span>
          <span
            className={`text-sm ${variant === "dark" ? "text-lime/70" : "text-ink/60"}`}
            aria-hidden
          >
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div
      className="mt-16 overflow-hidden border-y border-line [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] sm:mt-24"
      aria-hidden
    >
      <div className="flex w-max animate-marquee bg-lime py-3.5 text-ink">
        <Row items={MARQUEE_ITEMS} />
        <Row items={MARQUEE_ITEMS} />
      </div>
      <div className="flex w-max animate-marquee-rev border-t border-line bg-ink py-3.5">
        <Row
          items={["YS Labs", "Websites", "Apps", "AI Tools", "Indore"]}
          variant="dark"
        />
        <Row
          items={["YS Labs", "Websites", "Apps", "AI Tools", "Indore"]}
          variant="dark"
        />
      </div>
    </div>
  );
}
