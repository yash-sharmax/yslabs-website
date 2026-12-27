/* YS Labs logo — image mark cropped from the official logo
   (transparent PNG, works on light and dark backgrounds). */

export function YsMark({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/ys-logo-mark.png"
      alt="YS Labs logo"
      width={509}
      height={325}
      className={className}
      draggable={false}
    />
  );
}

export default function YsLogo({
  dark = false,
  tagline = false,
  markClass = "h-11 w-auto",
}: {
  dark?: boolean;
  tagline?: boolean;
  markClass?: string;
}) {
  return (
    <span className="flex shrink-0 items-center gap-2.5">
      <YsMark className={markClass} />
      <span className="leading-none">
        <span className="block text-[22px] font-extrabold tracking-tight">
          YS <span className="ys-labs-word" style={{ color: dark ? "#a6e813" : "#65a300" }}>Labs</span>
        </span>
        {tagline && (
          <span className="mt-1 block text-[9px] font-bold tracking-[0.22em] opacity-50">
            LEARN • BUILD • INNOVATE
          </span>
        )}
      </span>
    </span>
  );
}
