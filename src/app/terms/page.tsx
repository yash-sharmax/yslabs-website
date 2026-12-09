import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Terms & Conditions — YS Labs",
  description: "The terms under which YS Labs provides its services.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        desc="Last updated: December 2026. These terms describe how we work with you."
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <div className="space-y-6 text-base leading-relaxed text-muted">
              <h2 className="font-display text-xl font-bold text-ink">Our services</h2>
              <p>
                YS Labs provides website development, software development, ERP &amp; CRM
                solutions, AI solutions, business automation, application development, digital
                solutions and technical consulting. The exact scope, timeline and cost of any
                project are agreed with you in writing (email or WhatsApp) before work begins.
              </p>
              <h2 className="font-display text-xl font-bold text-ink">Your content and data</h2>
              <p>
                You own the content and data you provide to us, and the tools we build for you
                remain yours to use as agreed. We do not share your business information with
                anyone else without your permission.
              </p>
              <h2 className="font-display text-xl font-bold text-ink">Our work</h2>
              <p>
                We build carefully and test before delivery, but software is complex — if
                something we built does not work as agreed, tell us and we will fix it. Support
                after delivery is provided as agreed for each project, usually over WhatsApp.
              </p>
              <h2 className="font-display text-xl font-bold text-ink">Changes to these terms</h2>
              <p>
                We may update these terms from time to time. The version on this page is the
                current one. For questions, email team.yslabs@gmail.com or message us on
                WhatsApp at 98268 75811.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
