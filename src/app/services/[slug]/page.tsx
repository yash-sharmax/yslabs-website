import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SERVICES } from "@/lib/content";

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  return {
    title: service ? `${service.title} — YS Labs` : "Service — YS Labs",
    description: service?.desc ?? "YS Labs services.",
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = SERVICES.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow="Service" title={service.title} desc={service.longDesc} />

      <section className="bg-white py-16 sm:py-20" aria-label={`${service.title} details`}>
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <h2 className="font-display text-2xl font-bold text-ink">What this covers</h2>
            <ul className="mt-5 space-y-3">
              {service.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-base text-muted">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue/10 text-blue">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-2xl bg-mist p-7">
              <h3 className="font-display text-xl font-bold text-ink">Interested in this service?</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Tell us what you need — we will reply on WhatsApp and take it from there.
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-blue px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue/25 transition-all hover:bg-blue-dark"
              >
                Discuss your project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <aside className="rounded-2xl border border-line bg-white p-6">
              <h3 className="font-display text-lg font-bold text-ink">Other services</h3>
              <ul className="mt-4 space-y-3">
                {others.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/services/${other.slug}`}
                      className="group flex items-center justify-between gap-2 rounded-xl border border-line px-4 py-3 text-sm font-medium text-ink transition-all hover:border-blue/40 hover:text-blue"
                    >
                      {other.title}
                      <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/services"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                All services
              </Link>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  );
}
