/* Knightstark Technologies logo — official emblem image, clean crop.
   Black emblem tile (orbit-cut corner) + wordmark; dark variant for navy footer. */

export function YsMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/knightstark-mark.png"
      alt="Knightstark Technologies logo"
      width={960}
      height={960}
      className={`${className} block object-cover`}
      draggable={false}
    />
  );
}

export default function YsLogo({
  dark = false,
  tagline = false,
  markClass = "h-11 w-11 sm:h-12 sm:w-12",
}: {
  dark?: boolean;
  tagline?: boolean;
  markClass?: string;
}) {
  return (
    <span className="flex shrink-0 items-center gap-3">
      <span className="ys-cut-tile block shrink-0 overflow-hidden bg-black ring-1 ring-black/20 dark:ring-white/25">
        <YsMark className={markClass} />
      </span>
      <span className="leading-none">
        <span className={`block whitespace-nowrap text-[16px] font-extrabold tracking-tight sm:text-[21px] ${dark ? "text-white" : ""}`}>
          Knightstark{" "}
          <span className={dark ? "text-[#a6e813]" : "text-[#5f9400]"}>Technologies</span>
        </span>
        {tagline && (
          <span className={`mt-1.5 block whitespace-nowrap text-[7.5px] font-bold tracking-[0.16em] sm:text-[8.5px] sm:tracking-[0.2em] ${dark ? "text-white/55" : "opacity-50"}`}>
            STRENGTH • HONOR • EXCELLENCE
          </span>
        )}
      </span>
    </span>
  );
}
