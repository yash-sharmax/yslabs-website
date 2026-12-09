import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { INTRO_DESC, INTRO_EXTRA, INTRO_HEADING, VALUE_PROPS } from "@/lib/content";

/** Abstract geometric composition (SVG + CSS float) for the intro section. */
function GeometricArt() {
  return (
    <div
      className="relative mx-auto flex aspect-square w-full max-w-[440px] items-center justify-center"
      role="img"
      aria-label="Abstract geometric composition"
    >
      <div className="glow-blue absolute inset-0" aria-hidden="true" />
      <svg viewBox="0 0 440 440" className="relative h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="geoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <g className="animate-spin-slower" style={{ transformOrigin: "220px 220px" }}>
          <circle cx="220" cy="220" r="196" fill="none" stroke="#2563eb" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="3 9" />
          <circle cx="220" cy="24" r="5" fill="#2563eb" />
        </g>
        <circle cx="220" cy="220" r="150" fill="none" stroke="#2563eb" strokeOpacity="0.15" strokeWidth="1" />
        <g className="animate-float-slow">
          <polygon points="220,110 318,208 220,306 122,208" fill="#2563eb" fillOpacity="0.08" stroke="url(#geoGrad)" strokeWidth="2" />
        </g>
        <g className="animate-float-slower">
          <polygon points="220,158 278,216 220,274 162,216" fill="url(#geoGrad)" />
          <circle cx="220" cy="216" r="9" fill="#ffffff" />
        </g>
        <g fill="#06b6d4">
          <circle cx="96" cy="120" r="6" className="animate-pulse-node" />
          <circle cx="352" cy="150" r="6" className="animate-pulse-node" style={{ animationDelay: "-1.2s" }} />
          <circle cx="330" cy="330" r="6" className="animate-pulse-node" style={{ animationDelay: "-2s" }} />
        </g>
      </svg>
    </div>
  );
}

/** Company introduction: heading + description, geometric art, 3 value props. */
export default function Intro() {
  return (
    <section id="intro" className="scroll-mt-20 bg-white py-20 sm:py-28" aria-label="About YS Labs">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Who we are"
              title={INTRO_HEADING}
              desc={INTRO_DESC}
              align="left"
            />
            <Reveal delay={0.15} className="mt-5">
              <p className="max-w-xl text-base leading-relaxed text-muted">{INTRO_EXTRA}</p>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <GeometricArt />
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-3">
          {VALUE_PROPS.map((prop, i) => (
            <Reveal key={prop.title} delay={i * 0.1}>
              <article className="group h-full rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue/40 hover:shadow-xl hover:shadow-blue/10">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue to-cyan text-white shadow-md shadow-blue/20">
                  <prop.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink">{prop.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{prop.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
