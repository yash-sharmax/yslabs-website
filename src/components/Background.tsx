/**
 * Background — a light, page-wide ambient motion layer.
 *
 * Three large violet/indigo glows drift very slowly behind the whole
 * page (transform-only, radial gradients with a soft falloff — no blur
 * filter, so it stays cheap on phones). Opacity is kept low so text
 * stays readable. Disabled entirely under prefers-reduced-motion
 * (see globals.css).
 */
export default function Background() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute -right-40 top-[8%] size-[560px] animate-drift rounded-full bg-[radial-gradient(circle,rgba(96,32,112,0.2),transparent_55%)]" />
      <div className="absolute -left-48 top-[46%] size-[620px] animate-drift-2 rounded-full bg-[radial-gradient(circle,rgba(32,32,96,0.24),transparent_55%)]" />
      <div className="absolute -bottom-32 left-1/3 size-[520px] animate-drift-3">
        <div className="size-full animate-glow rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.14),transparent_55%)]" />
      </div>
    </div>
  );
}
