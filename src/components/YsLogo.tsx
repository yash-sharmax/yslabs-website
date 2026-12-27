/* YS Labs logo recreated in code (SVG) — no image file.
   Bold italic YS monogram with an orbit swoosh, lime green. */

export function YsMark({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 150 92" className={className} role="img" aria-label="YS Labs logo">
      <defs>
        <linearGradient id="ys-lime" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c8f31d" />
          <stop offset="55%" stopColor="#8ee000" />
          <stop offset="100%" stopColor="#5da800" />
        </linearGradient>
      </defs>
      {/* orbit swoosh behind */}
      <ellipse cx="75" cy="46" rx="71" ry="24" fill="none" stroke="url(#ys-lime)"
        strokeWidth="5" transform="rotate(-16 75 46)" strokeDasharray="300 160" strokeDashoffset="40" />
      {/* Y */}
      <polygon fill="url(#ys-lime)" transform="skewX(-8)"
        points="18,14 40,14 52,34 64,14 86,14 60,50 60,78 44,78 44,50" />
      {/* S */}
      <path d="M128 26 C118 12 88 14 90 32 C92 47 124 45 124 60 C124 76 94 80 82 66"
        fill="none" stroke="url(#ys-lime)" strokeWidth="15" strokeLinecap="butt" transform="skewX(-8)" />
      {/* orbit swoosh front arc */}
      <path d="M8 66 C40 92 112 88 144 34" fill="none" stroke="url(#ys-lime)"
        strokeWidth="5" strokeLinecap="round" strokeDasharray="120 300" strokeDashoffset="-30" />
    </svg>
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
    <span className="flex shrink-0 items-center gap-2">
      <YsMark className={markClass} />
      <span className="leading-none">
        <span className="block text-[22px] font-extrabold italic tracking-tight">
          YS <span style={{ color: dark ? "#c8f31d" : "#65a300" }}>Labs</span>
        </span>
        {tagline && (
          <span className="mt-1 block text-[9px] font-bold not-italic tracking-[0.22em] opacity-50">
            LEARN • BUILD • INNOVATE
          </span>
        )}
      </span>
    </span>
  );
}
