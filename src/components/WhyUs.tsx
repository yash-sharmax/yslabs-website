import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { WHY_DESC, WHY_FEATURES, WHY_HEADING } from "@/lib/content";

/** Two-column: heading + paragraph left, four feature cards right. */
export default function WhyUs() {
  return (
    <section className="bg-white py-20 sm:py-28" aria-label="Why choose us">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-blue uppercase">
            <span className="h-px w-8 bg-blue" aria-hidden="true" />
            Why Choose Us
          </span>
          <h2 className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-balance text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
            {WHY_HEADING}
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            {WHY_DESC}
          </p>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue transition-all hover:gap-2.5"
          >
            More about our approach
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {WHY_FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.08} className="h-full">
              <article className="h-full rounded-2xl border border-line bg-mist p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue/40 hover:bg-white hover:shadow-xl hover:shadow-blue/10">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-blue/10 text-blue">
                  <feature.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-ink">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{feature.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
