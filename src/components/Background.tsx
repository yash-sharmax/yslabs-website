/**
 * Background — a STATIC backdrop. Blueprint grid, three soft radial-gradient
 * glows and a dark vignette, plus a few fixed plus markers and corner ticks
 * for the blueprint feel. Nothing here moves: no panning, no drifting orbs,
 * no scan lines, no drawing lines, no rotation — the page stays still so
 * low-end phones run it smoothly. (Server component — zero client JS.)
 */

const PLUSSES = [
  { top: "22%", left: "8%" },
  { top: "64%", left: "14%" },
  { top: "30%", left: "86%" },
  { top: "74%", left: "90%" },
];

const CORNERS = [
  "left-4 top-4 border-l-2 border-t-2",
  "right-4 top-4 border-r-2 border-t-2",
  "bottom-4 left-4 border-b-2 border-l-2",
  "bottom-4 right-4 border-b-2 border-r-2",
];

export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* static blueprint grid */}
      <div className="blueprint-grid absolute inset-0" />
      {/* static glow orbs — soft radial gradients, no blur filter, no motion */}
      <div className="absolute -top-32 right-[-8%] size-[540px] bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.20)_0%,rgba(139,92,246,0.07)_45%,transparent_70%)]" />
      <div className="absolute left-[-10%] top-[38%] size-[460px] bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.18)_0%,rgba(99,102,241,0.06)_45%,transparent_70%)]" />
      <div className="absolute bottom-[-12%] right-[22%] size-[420px] bg-[radial-gradient(circle_at_center,rgba(167,139,250,0.16)_0%,rgba(167,139,250,0.05)_45%,transparent_70%)]" />
      {/* static plus markers at grid intersections */}
      {PLUSSES.map((p, i) => (
        <div
          key={i}
          className="absolute size-3.5 opacity-40"
          style={{ top: p.top, left: p.left }}
        >
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-violet-bright/60" />
          <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-violet-bright/60" />
        </div>
      ))}
      {/* static corner ticks */}
      {CORNERS.map((c, i) => (
        <div key={i} className={`absolute size-5 border-violet/50 opacity-40 ${c}`} />
      ))}
      {/* vignette for readability */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(10,10,11,0.55)_100%)]" />
    </div>
  );
}
