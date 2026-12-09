import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import SectionHeading from "./SectionHeading";
import { EXPERIENCES, EXPERIENCE_DESC, EXPERIENCE_HEADING } from "@/lib/content";

/** Animated SVG visual per experience type (CSS/SMIL only — no WebGL). */
function ExperienceVisual({ kind }: { kind: "neural" | "automation" | "ecosystem" }) {
  if (kind === "neural") {
    return (
      <svg viewBox="0 0 320 170" className="h-44 w-full" aria-hidden="true">
        <g stroke="#2563eb" strokeOpacity="0.5" strokeWidth="1.25" strokeDasharray="5 5" className="animate-dash-flow">
          <line x1="40" y1="35" x2="160" y2="85" />
          <line x1="40" y1="85" x2="160" y2="85" />
          <line x1="40" y1="135" x2="160" y2="85" />
          <line x1="160" y1="85" x2="280" y2="45" />
          <line x1="160" y1="85" x2="280" y2="85" />
          <line x1="160" y1="85" x2="280" y2="125" />
        </g>
        <g fill="#2563eb">
          <circle cx="40" cy="35" r="6" className="animate-pulse-node" />
          <circle cx="40" cy="85" r="6" className="animate-pulse-node" style={{ animationDelay: "-0.8s" }} />
          <circle cx="40" cy="135" r="6" className="animate-pulse-node" style={{ animationDelay: "-1.6s" }} />
          <circle cx="280" cy="45" r="6" className="animate-pulse-node" style={{ animationDelay: "-0.4s" }} />
          <circle cx="280" cy="85" r="6" className="animate-pulse-node" style={{ animationDelay: "-1.2s" }} />
          <circle cx="280" cy="125" r="6" className="animate-pulse-node" style={{ animationDelay: "-2s" }} />
        </g>
        <circle cx="160" cy="85" r="14" fill="#06b6d4" />
        <circle cx="160" cy="85" r="6" fill="#ffffff" />
      </svg>
    );
  }
  if (kind === "automation") {
    return (
      <svg viewBox="0 0 320 170" className="h-44 w-full" aria-hidden="true">
        <g stroke="#2563eb" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="6 6" className="animate-dash-flow">
          <line x1="86" y1="85" x2="138" y2="85" />
          <line x1="192" y1="85" x2="244" y2="85" />
        </g>
        <g>
          <rect x="26" y="60" width="60" height="50" rx="10" fill="#1b2947" stroke="#2563eb" strokeOpacity="0.6" />
          <rect x="134" y="60" width="60" height="50" rx="10" fill="#1b2947" stroke="#06b6d4" strokeOpacity="0.6" />
          <rect x="240" y="60" width="60" height="50" rx="10" fill="#1b2947" stroke="#2563eb" strokeOpacity="0.6" />
        </g>
        <circle r="5" fill="#06b6d4">
          <animateMotion dur="3s" repeatCount="indefinite" path="M56 85 H 274" />
        </circle>
        <g fill="#ffffff" fontSize="11" textAnchor="middle" fontFamily="Inter, sans-serif">
          <text x="56" y="89">IN</text>
          <text x="164" y="89">AI</text>
          <text x="270" y="89">OUT</text>
        </g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 170" className="h-44 w-full" aria-hidden="true">
      <g stroke="#2563eb" strokeOpacity="0.45" strokeWidth="1.25" strokeDasharray="5 5" className="animate-dash-flow">
        <line x1="110" y1="70" x2="210" y2="70" />
        <line x1="110" y1="110" x2="210" y2="110" />
        <line x1="160" y1="70" x2="160" y2="110" />
      </g>
      <g className="animate-float-slow">
        <rect x="42" y="42" width="76" height="56" rx="10" fill="#1b2947" stroke="#2563eb" strokeOpacity="0.6" />
        <rect x="54" y="58" width="52" height="6" rx="3" fill="#2563eb" fillOpacity="0.7" />
        <rect x="54" y="72" width="36" height="6" rx="3" fill="#06b6d4" fillOpacity="0.7" />
      </g>
      <g className="animate-float-slower">
        <rect x="202" y="42" width="76" height="56" rx="10" fill="#1b2947" stroke="#06b6d4" strokeOpacity="0.6" />
        <rect x="214" y="58" width="52" height="6" rx="3" fill="#06b6d4" fillOpacity="0.7" />
        <rect x="214" y="72" width="36" height="6" rx="3" fill="#2563eb" fillOpacity="0.7" />
      </g>
      <g className="animate-float-slow" style={{ animationDelay: "-2s" }}>
        <rect x="122" y="104" width="76" height="44" rx="10" fill="#1b2947" stroke="#2563eb" strokeOpacity="0.6" />
        <rect x="134" y="118" width="52" height="6" rx="3" fill="#2563eb" fillOpacity="0.7" />
        <rect x="134" y="130" width="36" height="6" rx="3" fill="#06b6d4" fillOpacity="0.7" />
      </g>
    </svg>
  );
}

/** Cinematic navy section: three technology experiences with animated visuals. */
export default function TechExperience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-20 overflow-hidden bg-navy py-20 text-white sm:py-28"
      aria-label="Featured technology experience"
    >
      <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Featured Technology Experience"
          title={EXPERIENCE_HEADING}
          desc={EXPERIENCE_DESC}
          dark
        />

        <div className="mt-14 grid gap-5 [perspective:1200px] lg:grid-cols-3">
          {EXPERIENCES.map((exp, i) => (
            <Reveal key={exp.index} delay={i * 0.1} className="h-full">
              <TiltCard className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line-dark bg-navy-2 transition-all duration-300 hover:-translate-y-1.5 hover:border-blue/50 hover:shadow-2xl hover:shadow-blue/20">
                <div className="border-b border-line-dark bg-navy px-6 pt-6 pb-2">
                  <ExperienceVisual kind={exp.visual} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold tracking-[0.2em] text-cyan uppercase">
                    {exp.index} · {exp.eyebrow}
                  </span>
                  <h3 className="mt-3 font-display text-xl leading-snug font-bold text-white">
                    {exp.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{exp.desc}</p>
                </div>
              </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
