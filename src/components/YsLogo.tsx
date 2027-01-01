/* Knightstark Technologies logo — official emblem, clean crop.
   Black ground blends into the black/gold identity in both themes;
   never placed in a white box, never stretched. */

export function YsMark({ className = "h-12 w-12" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/knightstark-mark.png"
      alt="Knightstark Technologies logo"
      width={960}
      height={960}
      className={`${className} object-contain`}
      draggable={false}
    />
  );
}

export default function YsLogo({
  tagline = false,
  markClass = "h-12 w-12 sm:h-14 sm:w-14",
}: {
  dark?: boolean;
  tagline?: boolean;
  markClass?: string;
}) {
  return (
    <span className="flex shrink-0 items-center gap-3">
      <span className="ks-logo-frame block shrink-0 overflow-hidden bg-black">
        <YsMark className={markClass} />
      </span>
      <span className="leading-none">
        <span className="ks-wordmark block whitespace-nowrap text-[17px] sm:text-[22px]">
          KNIGHT<span className="ks-wordmark-gold">STARK</span>
        </span>
        <span className="mt-1 block whitespace-nowrap text-[8.5px] font-bold tracking-[0.42em] opacity-70 sm:text-[10px]">
          TECHNOLOGIES
        </span>
        {tagline && (
          <span className="mt-1.5 hidden whitespace-nowrap text-[7.5px] font-semibold tracking-[0.24em] text-[#c9a227] sm:block">
            STRENGTH • HONOR • EXCELLENCE
          </span>
        )}
      </span>
    </span>
  );
}
