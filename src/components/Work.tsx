import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import SectionHeading from "./SectionHeading";
import { WORK, WORK_DESC, WORK_HEADING } from "@/lib/content";

/**
 * Featured projects — ONLY the four real products. No screenshots (none are
 * real), so each card uses a clean typographic panel instead of a fake image.
 */
export default function Work() {
  return (
    <section id="work" className="scroll-mt-20 bg-mist py-20 sm:py-28" aria-label="Featured projects">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Our Work" title={WORK_HEADING} desc={WORK_DESC} />

        <div className="mt-14 grid gap-5 [perspective:1200px] lg:grid-cols-2">
          {WORK.map((project, i) => (
            <Reveal key={project.name} delay={(i % 2) * 0.1} className="h-full">
              <TiltCard className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue/10">
                <div className="relative flex min-h-[180px] flex-col justify-between overflow-hidden bg-gradient-to-br from-navy via-navy-2 to-navy-3 p-7">
                  <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
                  <div className="relative flex items-start justify-between">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white">
                      {project.category}
                    </span>
                    <span className="font-display text-5xl font-bold text-white/15" aria-hidden="true">
                      {project.index}
                    </span>
                  </div>
                  <div className="relative">
                    <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                      {project.name}
                      {project.version ? (
                        <span className="ml-2 align-middle text-sm font-semibold text-cyan">
                          {project.version}
                        </span>
                      ) : null}
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">{project.tagline}</p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="flex-1 text-sm leading-relaxed text-muted sm:text-base">
                    {project.desc}
                  </p>
                  <a
                    href={project.href}
                    className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue"
                  >
                    {project.cta}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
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
