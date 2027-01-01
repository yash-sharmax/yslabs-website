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
  markClass = "h-10 w-10 min-[560px]:h-12 min-[560px]:w-12",
}: {
  dark?: boolean;
  tagline?: boolean;
  markClass?: string;
}) {
  return (
    <span className="flex min-w-0 items-center gap-2.5 min-[560px]:gap-3">
      <span className="ys-cut-tile block shrink-0 overflow-hidden bg-black ring-1 ring-black/20 dark:ring-white/25">
        <YsMark className={markClass} />
      </span>
      <span className="min-w-0 leading-none">
        <span className={`block text-[15px] font-extrabold leading-[1.08] tracking-tight min-[560px]:whitespace-nowrap min-[560px]:text-[21px] min-[560px]:leading-none ${dark ? "text-white" : ""}`}>
          Knightstark{" "}
          <span className={`block min-[560px]:inline ${dark ? "text-[#a6e813]" : "text-[#5f9400]"}`}>Technologies</span>
        </span>
        {tagline && (
          <span className={`mt-1.5 hidden whitespace-nowrap text-[7.5px] min-[560px]:block font-bold tracking-[0.16em] sm:text-[8.5px] sm:tracking-[0.2em] ${dark ? "text-white/55" : "opacity-50"}`}>
            STRENGTH • HONOR • EXCELLENCE
          </span>
        )}
      </span>
    </span>
  );
}
