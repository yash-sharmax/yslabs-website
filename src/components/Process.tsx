import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { PROCESS_DESC, PROCESS_HEADING, PROCESS_STEPS } from "@/lib/content";

/** Horizontal timeline (desktop) / vertical stack (mobile): four stages. */
export default function Process() {
  return (
    <section className="bg-white py-20 sm:py-28" aria-label="How we work">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="How We Work" title={PROCESS_HEADING} desc={PROCESS_DESC} />

        <div className="relative mt-14">
          <div
            className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-blue via-cyan to-blue lg:block"
            aria-hidden="true"
          />
          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.index} delay={i * 0.1}>
                <li className="relative flex flex-col items-start gap-4">
                  <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue to-cyan text-white shadow-lg shadow-blue/25">
                    <step.icon className="h-6 w-6" aria-hidden="true" />
                    <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-[11px] font-bold text-white">
                      {step.index}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-ink">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
