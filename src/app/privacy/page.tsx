import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy — YS Labs",
  description: "How YS Labs handles information you share with us.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        desc="Last updated: December 2026. This page explains, in plain language, what information we collect and how we use it."
      />
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <div className="space-y-6 text-base leading-relaxed text-muted">
              <p>
                YS Labs is a small software team based in Indore, India. We build websites,
                custom software, AI tools and business systems for local businesses and schools.
              </p>
              <h2 className="font-display text-xl font-bold text-ink">Information you share with us</h2>
              <p>
                When you send us an enquiry — through the form on this website, by email, or on
                WhatsApp — you share your name, contact details and the details of your project.
                We use that information only to understand your enquiry and reply to you.
              </p>
              <h2 className="font-display text-xl font-bold text-ink">What we do not do</h2>
              <p>
                We do not sell, rent or share your information with anyone else. We do not run
                advertising trackers on this website, and we do not collect information about you
                beyond what you choose to send us.
              </p>
              <h2 className="font-display text-xl font-bold text-ink">Our apps</h2>
              <p>
                Our apps (YS Store, Life Game, MathMitra and Staff Manager) each handle accounts
                and data as described inside the app itself. If you have a question about your
                data in any of them, contact us at team.yslabs@gmail.com.
              </p>
              <h2 className="font-display text-xl font-bold text-ink">Contact</h2>
              <p>
                For any privacy question, email us at team.yslabs@gmail.com or message us on
                WhatsApp at 98268 75811.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
