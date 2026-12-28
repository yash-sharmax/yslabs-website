/* YS Labs custom icon set — hand-drawn for the main site, no icon library.
   Geometry comes from the YS logo: the angular Y fork, the S cut and the
   orbit swoosh that rings the mark. Every glyph is drawn on a 24 grid with
   the same stroke, angular joins and one lime "orbit dot" accent
   (override with --ys-icon-accent on lime surfaces). */

type IconProps = {
  size?: number;
  className?: string;
  strokeWidth?: number;
};

function base({ size = 20, className, strokeWidth = 1.9 }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };
}

const ACCENT = "var(--ys-icon-accent, #74ad00)";

/** Signature Y-fork mark, used as the section/tag glyph. */
export function YsFork(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.5 4.5 12 12l8.5-7.5" />
      <path d="M12 12v8" />
      <path d="M2.8 16.8c4.6 3.4 12.8 3.2 18.4-4.6" stroke={ACCENT} />
    </svg>
  );
}

/** Diagonal arrow with the orbit swoosh as its tail. */
export function YsArrowOut(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.5 17.5 17 7" />
      <path d="M9.5 5h9v9" />
      <path d="M3.6 14.6c.6 3.6 3.2 5.8 7 6" stroke={ACCENT} />
    </svg>
  );
}

export function YsArrow(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.5 12h16" />
      <path d="m14.5 6 5.5 6-5.5 6" />
      <path d="M4 17.4c3 1.7 6.6 1.8 9.6.4" stroke={ACCENT} />
    </svg>
  );
}

export function YsArrowUp(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 20V5" />
      <path d="m6 10.5 6-6 6 6" />
    </svg>
  );
}

export function YsBack(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M20.5 12h-16" />
      <path d="m9.5 6-5.5 6 5.5 6" />
    </svg>
  );
}

export function YsCheck(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m4.5 13.2 5 5L19.5 6.8" />
      <circle cx="20" cy="19.4" r="1.35" fill={ACCENT} stroke="none" />
    </svg>
  );
}

/** Check held inside the orbit ring. */
export function YsVerified(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M20.2 9.2A8.6 8.6 0 1 1 15 4" />
      <path d="m8.4 12.6 2.6 2.6 5-5.6" />
      <circle cx="18.6" cy="5.2" r="1.6" fill={ACCENT} stroke="none" />
    </svg>
  );
}

/** Shield carrying the Y fork. */
export function YsShield(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.2 19 5.6v5.6c0 4.8-2.9 8.2-7 9.9-4.1-1.7-7-5.1-7-9.9V5.6Z" />
      <path d="m8.6 8.8 3.4 3.4 3.4-3.4" stroke={ACCENT} />
      <path d="M12 12.2v4.3" stroke={ACCENT} />
    </svg>
  );
}

/** Console panel with a cut corner and the fork inside. */
export function YsConsole(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 4h11L20 8.5v11H4.5Z" />
      <path d="M15.5 4v4.5H20" />
      <path d="m8.4 10.6 3.6 3.4 3.6-3.4" stroke={ACCENT} />
      <path d="M12 14v3.6" stroke={ACCENT} />
    </svg>
  );
}

export function YsMail(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.5 6.5h13L20.5 10v8h-17Z" />
      <path d="m3.8 7.2 8.2 6 8.2-6" />
      <path d="M16.5 6.5V10h4" stroke={ACCENT} />
    </svg>
  );
}

export function YsPhone(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6.7 3.8h3l1.4 4.6-2.2 1.9a13.6 13.6 0 0 0 5 5l1.9-2.2 4.6 1.4v3a2.2 2.2 0 0 1-2.4 2.2C10.5 19.1 5 13.6 4.5 6.2A2.2 2.2 0 0 1 6.7 3.8Z" />
      <path d="M15.5 3.6c2.6.7 4.4 2.5 5 5" stroke={ACCENT} />
    </svg>
  );
}

export function YsPin(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 21.2S5.6 15.8 5.6 10.1a6.4 6.4 0 1 1 12.8 0c0 5.7-6.4 11.1-6.4 11.1Z" />
      <circle cx="12" cy="10.2" r="2.3" fill={ACCENT} stroke="none" />
    </svg>
  );
}

export function YsClock(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="11.4" cy="12.6" r="7.8" />
      <path d="M11.4 8.2v4.4l3.4 2" />
      <circle cx="19.6" cy="4.8" r="1.6" fill={ACCENT} stroke="none" />
    </svg>
  );
}

/** Offset menu bars — the middle bar is pushed like the S cut. */
export function YsMenu(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 6.8h16" />
      <path d="M8 12h12" />
      <path d="M4 17.2h9.5" />
      <circle cx="18.4" cy="17.2" r="1.5" fill={ACCENT} stroke="none" />
    </svg>
  );
}

export function YsClose(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m6.2 6.2 11.6 11.6" />
      <path d="m17.8 6.2-7.4 7.4" />
      <circle cx="6.4" cy="17.8" r="1.5" fill={ACCENT} stroke="none" />
    </svg>
  );
}

export function YsPlus(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 5v14" />
      <path d="M5 12h14" stroke={ACCENT} />
    </svg>
  );
}

export function YsTrash(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 6.5h15" />
      <path d="M9.2 6.5v-2h5.6v2" />
      <path d="m6.6 6.5 1 13.2h8.8l1-13.2" />
      <path d="M10.2 10.5v5.8M13.8 10.5v5.8" stroke={ACCENT} />
    </svg>
  );
}

export function YsSchool(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M3.5 10.2 12 4.6l8.5 5.6" />
      <path d="M6.2 10.2v9.3h11.6v-9.3" />
      <path d="m9.4 12.8 2.6 2.4 2.6-2.4" stroke={ACCENT} />
      <path d="M12 15.2v4.3" stroke={ACCENT} />
      <circle cx="12" cy="3" r="1.3" fill={ACCENT} stroke="none" />
    </svg>
  );
}

export function YsStore(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m4.8 9.6 1.4-5h11.6l1.4 5" />
      <path d="M4.8 9.6a2.4 2.4 0 0 0 4.8 0 2.4 2.4 0 0 0 4.8 0 2.4 2.4 0 0 0 4.8 0" />
      <path d="M6.4 13v6.8h11.2V13" />
      <path d="M9.6 19.8v-3.4h4.8v3.4" stroke={ACCENT} />
    </svg>
  );
}

export function YsLaunch(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.4c3 3 4 6.6 3.6 10.6H8.4C8 10 9 6.4 12 3.4Z" />
      <circle cx="12" cy="9" r="1.9" fill={ACCENT} stroke="none" />
      <path d="m8.4 14-2.8 4.4 3.4-.4M15.6 14l2.8 4.4-3.4-.4" />
      <path d="M10.4 17.6c.4 1.8 1 3 1.6 3.8.6-.8 1.2-2 1.6-3.8" stroke={ACCENT} />
    </svg>
  );
}

/** Three nodes joined by the orbit curve. */
export function YsFlow(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="6" cy="6" r="2.7" />
      <circle cx="18" cy="12" r="2.7" />
      <circle cx="6" cy="18" r="2.7" fill={ACCENT} stroke="none" />
      <path d="M8.4 7.4c3 .8 4.6 2 6.8 3.2M15.4 14.4c-2.4 1.6-4.2 2.4-6.6 2.9" />
    </svg>
  );
}

/** Angular four-point spark — the anti-sparkles. */
export function YsSpark(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M11 3.4 13 10l6.6 2-6.6 2-2 6.6L9 14l-6.6-2L9 10Z" fill="currentColor" stroke="none" />
      <circle cx="19.2" cy="5" r="1.5" fill={ACCENT} stroke="none" />
    </svg>
  );
}

export function YsChat(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4.5 5h11L20 9.5V16h-7.6L7 20.6V16H4.5Z" />
      <circle cx="8.6" cy="11.8" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="12.4" cy="11.8" r="1.25" fill={ACCENT} stroke="none" />
      <circle cx="16.2" cy="11.8" r="1.25" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ---- Service glyphs ---- */

export function YsWeb(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 5h12.5L20 8.5V19H4Z" />
      <path d="M4 9.2h16" />
      <circle cx="6.8" cy="7.1" r="1" fill={ACCENT} stroke="none" />
      <path d="M7 16.6c3.4-3.4 6.8-3.6 10-.8" />
    </svg>
  );
}

export function YsErp(props: IconProps) {
  return (
    <svg {...base(props)}>
      <ellipse cx="12" cy="5.8" rx="7" ry="2.9" />
      <path d="M5 5.8v12.4c0 1.6 3.1 2.9 7 2.9s7-1.3 7-2.9V5.8" />
      <path d="M5 12c0 1.6 3.1 2.9 7 2.9s7-1.3 7-2.9" stroke={ACCENT} />
    </svg>
  );
}

export function YsCrm(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="9.2" cy="8.8" r="3.4" />
      <path d="M3.6 20c.6-3.4 2.8-5.2 5.6-5.2s5 1.8 5.6 5.2" />
      <path d="M15.8 6.2a3.4 3.4 0 0 1 0 5.9M17.6 15.2c1.7.7 2.8 2.3 3.2 4.8" stroke={ACCENT} />
    </svg>
  );
}

export function YsApp(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 3.6h7.5L18 7.1v13.3H7Z" />
      <path d="M14.5 3.6v3.5H18" />
      <path d="m9.6 10.4 2.9 2.8 2.9-2.8" stroke={ACCENT} />
      <path d="M12.5 13.2v4" stroke={ACCENT} />
    </svg>
  );
}

export function YsCode(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m8.6 7-4.8 5 4.8 5" />
      <path d="m15.4 7 4.8 5-4.8 5" />
      <path d="m13.6 4.8-3.2 14.4" stroke={ACCENT} />
    </svg>
  );
}

/* ---- Theme glyphs ---- */

export function YsSun(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="11.2" cy="12.8" r="3.7" />
      <path d="M11.2 4.6v2.4M11.2 18.6v2.4M3 12.8h2.4M17 12.8h2.4M5.4 7l1.7 1.7M15.3 16.9l1.7 1.7M17 7l-1.7 1.7M7.1 16.9l-1.7 1.7" />
      <circle cx="19.8" cy="4.4" r="1.5" fill={ACCENT} stroke="none" />
    </svg>
  );
}

export function YsMoon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M19.6 15.4A8.6 8.6 0 1 1 8.6 4.4a7 7 0 0 0 11 11Z" />
      <path d="m17.8 3.6.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7Z" fill={ACCENT} stroke="none" />
    </svg>
  );
}

/** Wide orbit arc with a travelling dot — replaces blur-blob decoration. */
export function OrbitArc({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 190" fill="none" aria-hidden className={className}>
      <ellipse cx="210" cy="150" rx="205" ry="118" transform="rotate(-14 210 150)"
        stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 7" opacity="0.55" />
      <ellipse cx="210" cy="150" rx="160" ry="88" transform="rotate(-14 210 150)"
        stroke="currentColor" strokeWidth="1.4" opacity="0.8" />
      <circle cx="352" cy="66" r="6" fill="#8fce00" />
      <circle cx="86" cy="196" r="4" fill="currentColor" opacity="0.7" />
    </svg>
  );
}
