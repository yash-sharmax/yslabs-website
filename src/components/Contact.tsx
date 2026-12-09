import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import Reveal from "./Reveal";
import EnquiryForm from "./EnquiryForm";
import {
  CONTACT_CTA_PRIMARY,
  CONTACT_CTA_SECONDARY,
  CONTACT_DESC,
  CONTACT_FORM_NOTE,
  CONTACT_FORM_TITLE,
  CONTACT_HEADING,
  EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/content";

/** Deep navy contact / CTA section with the enquiry form. */
export default function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-navy py-20 text-white sm:py-28"
      aria-label="Contact us"
    >
      <div className="bg-grid-dark absolute inset-0" aria-hidden="true" />
      <div className="glow-blue absolute -top-24 right-0 h-[380px] w-[380px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-cyan uppercase">
                <span className="h-px w-8 bg-cyan" aria-hidden="true" />
                Contact
              </span>
              <h2 className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
                {CONTACT_HEADING}
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
                {CONTACT_DESC}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#enquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-blue px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue/30 transition-all hover:bg-blue-dark"
                >
                  {CONTACT_CTA_PRIMARY}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:border-white hover:bg-white/10"
                >
                  {CONTACT_CTA_SECONDARY}
                </a>
              </div>

              <ul className="mt-10 space-y-4 text-sm">
                <li>
                  <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 text-slate-300 transition-colors hover:text-white">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-cyan">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {EMAIL}
                  </a>
                </li>
                <li>
                  <a href={PHONE_TEL} className="flex items-center gap-3 text-slate-300 transition-colors hover:text-white">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-cyan">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-slate-300 transition-colors hover:text-white"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-cyan">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    WhatsApp {WHATSAPP_DISPLAY} — fastest reply
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div id="enquiry" className="scroll-mt-28">
              <h3 className="mb-3 font-display text-xl font-bold text-white">
                {CONTACT_FORM_TITLE}
              </h3>
              <p className="mb-5 text-sm text-slate-400">{CONTACT_FORM_NOTE}</p>
              <EnquiryForm />
            </div>
          </Reveal>
        </div>

        <p className="mt-14 text-center text-xs text-slate-500">
          Based in Indore, India · Available for select projects · Est. 2026
        </p>
      </div>
    </section>
  );
}
