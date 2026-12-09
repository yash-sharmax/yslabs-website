import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import EnquiryForm from "@/components/EnquiryForm";
import Reveal from "@/components/Reveal";
import {
  BASED_LINE,
  CONTACT_FORM_NOTE,
  CONTACT_FORM_TITLE,
  EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact — YS Labs",
  description:
    "Contact YS Labs — send an enquiry about a website, app, ERP/CRM system or AI assistant. Based in Indore, India.",
};

const INFO = [
  {
    icon: Mail,
    label: "Email",
    value: EMAIL,
    href: `mailto:${EMAIL}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: PHONE_DISPLAY,
    href: PHONE_TEL,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: `${WHATSAPP_DISPLAY} — fastest reply`,
    href: WHATSAPP_URL,
  },
  {
    icon: MapPin,
    label: "Location",
    value: BASED_LINE,
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Have an Idea? Let's Build Something Meaningful."
        desc="Whether you're planning a new digital product, improving business operations or exploring AI-powered solutions, our team is ready to understand your vision."
      />

      <section className="bg-white py-16 sm:py-20" aria-label="Contact form and details">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <h2 className="font-display text-2xl font-bold text-ink">{CONTACT_FORM_TITLE}</h2>
            <p className="mt-2 mb-6 text-sm text-muted">{CONTACT_FORM_NOTE}</p>
            <EnquiryForm />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="flex flex-col gap-4">
              {INFO.map((item) => (
                <article
                  key={item.label}
                  className="flex items-start gap-4 rounded-2xl border border-line bg-mist p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue/10 text-blue">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold tracking-wide text-muted uppercase">
                      {item.label}
                    </h3>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="mt-1 block text-base font-semibold text-ink hover:text-blue"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-base font-semibold text-ink">{item.value}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
