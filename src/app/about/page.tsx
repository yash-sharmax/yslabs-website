import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import Process from "@/components/Process";
import Reveal from "@/components/Reveal";
import {
  ABOUT_APPROACH_DESC,
  ABOUT_APPROACH_TITLE,
  ABOUT_HEADING,
  ABOUT_INTRO,
  ABOUT_VISION_DESC,
  ABOUT_VISION_TITLE,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us — YS Labs",
  description:
    "YS Labs is a small software team from Indore, run by Yash Sharma. We build websites, custom software, AI tools and business systems for local businesses and schools.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Us" title={ABOUT_HEADING} desc={ABOUT_INTRO} />

      <section className="bg-white py-16 sm:py-20" aria-label="Our approach and vision">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-2xl border border-line bg-mist p-8">
              <h2 className="font-display text-2xl font-bold text-ink">{ABOUT_APPROACH_TITLE}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{ABOUT_APPROACH_DESC}</p>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="h-full rounded-2xl border border-line bg-mist p-8">
              <h2 className="font-display text-2xl font-bold text-ink">{ABOUT_VISION_TITLE}</h2>
              <p className="mt-3 text-base leading-relaxed text-muted">{ABOUT_VISION_DESC}</p>
            </article>
          </Reveal>
        </div>
      </section>

      <Process />

      <section className="bg-mist py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-ink">Have an idea to discuss?</h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              Tell us what you need — a website, an app, or an AI assistant for your business.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue/25 transition-all hover:bg-blue-dark"
            >
              Contact our team
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
