import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import SectionHeading from "./SectionHeading";
import { SERVICES, SERVICES_DESC, SERVICES_HEADING } from "@/lib/content";

/** Premium grid of eight service cards, each linking to its detail page. */
export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-mist py-20 sm:py-28" aria-label="Our services">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Our Services" title={SERVICES_HEADING} desc={SERVICES_DESC} />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 [perspective:1200px]">
          {SERVICES.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 4) * 0.08} className="h-full">
              <TiltCard className="h-full">
                <article className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 preserve-3d transition-all duration-300 hover:-translate-y-1.5 hover:border-blue/40 hover:shadow-xl hover:shadow-blue/10">
                  <div
                    className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue/10 text-blue transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-blue group-hover:to-cyan group-hover:text-white"
                    style={{ transform: "translateZ(28px)" }}
                  >
                    <service.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3
                    className="font-display text-lg leading-snug font-bold text-ink"
                    style={{ transform: "translateZ(16px)" }}
                  >
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{service.desc}</p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition-all hover:gap-2.5"
                    aria-label={`Explore ${service.title}`}
                  >
                    Explore Service
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
