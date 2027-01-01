/* Knightstark Technologies logo — official image mark
   (black badge, works on light and dark backgrounds). */

export function YsMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/knightstark-mark.png"
      alt="Knightstark Technologies logo"
      width={960}
      height={960}
      className={`${className} object-cover`}
      draggable={false}
    />
  );
}

export default function YsLogo({
  dark = false,
  tagline = false,
  markClass = "h-9 w-9 sm:h-11 sm:w-11",
}: {
  dark?: boolean;
  tagline?: boolean;
  markClass?: string;
}) {
  return (
    <span className="flex shrink-0 items-center gap-2.5">
      <span className="ys-cut-tile block overflow-hidden bg-black">
        <YsMark className={markClass} />
      </span>
      <span className="leading-none">
        <span className="block whitespace-nowrap text-[15px] font-extrabold tracking-tight sm:text-[21px]">
          Knightstark{" "}
          <span style={{ color: dark ? "#d4af37" : "#9a7b1c" }}>Technologies</span>
        </span>
        {tagline && (
          <span className="mt-1 block whitespace-nowrap text-[7px] font-bold tracking-[0.14em] sm:text-[8.5px] sm:tracking-[0.2em] opacity-50">
            STRENGTH • HONOR • EXCELLENCE
          </span>
        )}
      </span>
    </span>
  );
}
