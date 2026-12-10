"use client";

import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import {
  CONTACT_BASED_LINE,
  CONTACT_CTA_LABEL,
  CONTACT_CTA_SUB,
  CONTACT_CTA_TITLE,
  CONTACT_INDEX,
  CONTACT_INTRO,
  CONTACT_LABEL,
  CONTACT_TITLE,
  EMAIL,
  FOOTER_ABOUT,
  FOOTER_COPYRIGHT,
  FOOTER_CREDIT,
  FOOTER_PILLS,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/content";
import { Reveal, SectionHead } from "./Reveal";
import { Logo } from "./Nav";
import { LogoMark } from "./LogoIntro";

const CONTACTS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: WHATSAPP_DISPLAY,
    note: "Fastest way to reach us",
    href: WHATSAPP_URL,
    external: true,
  },
  {
    icon: Phone,
    label: "Call us",
    value: PHONE_DISPLAY,
    note: "9 AM – 10 PM",
    href: PHONE_TEL,
    external: false,
  },
  {
    icon: Mail,
    label: "Email",
    value: EMAIL,
    note: "We reply within a day",
    href: `mailto:${EMAIL}`,
    external: false,
  },
];

export default function Contact() {
  return (
    <>
      <section id="contact" className="depth-room mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHead index={CONTACT_INDEX} label={CONTACT_LABEL} title={CONTACT_TITLE} />
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
            {CONTACT_INTRO}
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <a
            href={`mailto:${EMAIL}`}
            className="group mt-8 inline-block break-all font-display text-[clamp(1.5rem,5vw,3.2rem)] uppercase leading-none tracking-wide text-paper underline decoration-violet/60 decoration-2 underline-offset-8 transition-all duration-300 hover:text-violet-bright hover:decoration-violet"
          >
            {EMAIL}
          </a>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {CONTACTS.map((c, i) => (
            <Reveal key={c.label} delay={0.1 + i * 0.1} variant="pop" className="h-full">
              <div className="spot-card shine-card glass-strong group flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet/60">
                <a
                  href={c.href}
                  {...(c.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex h-full flex-col"
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-violet to-indigo text-white transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-[0_0_28px_rgba(139,92,246,0.55)]">
                    <c.icon className="size-6" strokeWidth={1.75} />
                  </span>
                  <span className="mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
                    {c.label}
                  </span>
                  <span className="mt-1.5 break-all text-xl font-bold text-paper">
                    {c.value}
                  </span>
                  <span className="mt-1 text-sm text-mute">{c.note}</span>
                  <span className="mt-5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-mute transition-colors group-hover:text-violet-bright">
                    Reach out
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="glass-featured mt-10 flex flex-col items-start gap-5 rounded-2xl border border-violet/40 p-7 transition-shadow duration-300 hover:shadow-[0_0_44px_rgba(139,92,246,0.22)] sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <p className="font-display text-2xl uppercase leading-tight tracking-wide text-paper sm:text-3xl">
              {CONTACT_CTA_TITLE}
              <span className="gradient-text-violet mt-1 block text-2xl sm:text-3xl">
                {CONTACT_CTA_SUB}
              </span>
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-violet to-indigo px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.15em] text-white shadow-[0_0_32px_rgba(139,92,246,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_48px_rgba(139,92,246,0.65)]"
            >
              {CONTACT_CTA_LABEL}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-10 text-center font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
            {CONTACT_BASED_LINE}
          </p>
        </Reveal>
      </section>

      <footer className="overflow-hidden border-t border-line">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8">
          <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div>
              <Logo />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">
                {FOOTER_ABOUT}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {FOOTER_PILLS.map((p) => (
                  <span
                    key={p}
                    className="glass-panel rounded-full border border-violet/40 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-violet-bright transition-all duration-300 hover:-translate-y-0.5 hover:border-violet hover:bg-violet/15 hover:shadow-[0_0_20px_rgba(139,92,246,0.35)]"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
            <nav
              className="grid grid-cols-2 gap-x-12 gap-y-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-mute sm:grid-cols-3"
              aria-label="Footer"
            >
              {NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="transition-colors hover:text-violet-bright"
                >
                  {l.label}
                </a>
              ))}
              <a href="#work" className="transition-colors hover:text-violet-bright">
                Our work
              </a>
              <a href="/store" className="transition-colors hover:text-violet-bright">
                YS Store
              </a>
              <a
                href="https://yashx.xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-violet-bright"
              >
                Portfolio ↗
              </a>
            </nav>
          </div>
          </Reveal>
          <Reveal delay={0.1}>
          <div className="mt-10 flex items-center justify-center gap-4 opacity-90">
            <LogoMark interactive className="h-14 w-auto sm:h-16" />
            <span className="font-sans text-2xl font-semibold tracking-[0.32em] text-paper sm:text-3xl">
              YS&nbsp;LABS
            </span>
          </div>
          <div
            className="mt-8 select-none text-center font-display text-[clamp(4rem,17vw,13rem)] uppercase leading-[0.8] tracking-[0.01em] text-outline"
            aria-hidden
          >
            YS Labs
          </div>
          </Reveal>
          <Reveal delay={0.15}>
          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-mute sm:flex-row">
            <span>{FOOTER_COPYRIGHT}</span>
            <span>{FOOTER_CREDIT}</span>
          </div>
          </Reveal>
        </div>
      </footer>
    </>
  );
}
