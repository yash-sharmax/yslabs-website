"use client";

import { ArrowUp, ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/data";
import { scrollToSection } from "@/lib/scroll";
import { Reveal, SectionHead } from "./Reveal";
import { Logo } from "./Nav";
import ContactForm from "./ContactForm";

const CONTACTS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "98268 75811",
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
      <section id="contact" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHead
          index="06"
          label="Talk to us"
          title={
            <>
              Let&apos;s build{" "}
              <em className="font-serif font-normal italic text-gradient">
                yours.
              </em>
            </>
          }
        />
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-mute sm:text-lg">
            Tell us what you need — a website, an app, or an AI assistant for
            your business. Send an enquiry below, or reach us directly.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {CONTACTS.map((c, i) => (
            <Reveal key={c.label} delay={0.1 + i * 0.07}>
              <a
                href={c.href}
                {...(c.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group glass shine flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-gradient-s text-paper transition-transform duration-300 group-hover:rotate-6">
                  <c.icon className="size-6" strokeWidth={1.75} />
                </span>
                <span className="mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
                  {c.label}
                </span>
                <span className="mt-1.5 break-all font-display text-xl font-bold text-paper">
                  {c.value}
                </span>
                <span className="mt-1 text-sm text-mute">{c.note}</span>
                <span className="mt-5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-mute transition-colors group-hover:text-accent">
                  Reach out
                  <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-5">
          <Reveal delay={0.1} className="lg:col-span-3">
            <ContactForm />
          </Reveal>
          <Reveal delay={0.18} className="lg:col-span-2">
            <div className="glass relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-2xl p-7 sm:p-8">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-s-violet/40 blur-[70px]"
              />
              <div className="relative">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                  Prefer to talk?
                </p>
                <p className="mt-4 font-display text-2xl font-bold leading-tight text-paper sm:text-3xl">
                  Have a project in mind?
                  <span className="block font-serif text-2xl font-normal italic text-gradient sm:text-3xl">
                    Message us — it takes a minute.
                  </span>
                </p>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-mute">
                  No forms, no waiting on email. Tell us what you need on
                  WhatsApp and we&apos;ll take it from there.
                </p>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.15em] text-ink transition-transform duration-300 hover:scale-[1.04] active:scale-95"
              >
                Chat on WhatsApp
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="overflow-hidden border-t border-line">
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-14 sm:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            <div>
              <Logo />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">
                Websites, apps &amp; AI tools for real businesses. Built in
                Indore, supported on WhatsApp.
              </p>
            </div>
            <nav className="grid grid-cols-2 gap-x-12 gap-y-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-mute sm:grid-cols-3" aria-label="Footer">
              <a href="#services" className="transition-colors hover:text-accent">Services</a>
              <a href="#work" className="transition-colors hover:text-accent">Our work</a>
              <a href="#process" className="transition-colors hover:text-accent">Process</a>
              <a href="#about" className="transition-colors hover:text-accent">About</a>
              <a href="/store" className="transition-colors hover:text-accent">YS Store</a>
              <a href="https://yashx.xyz" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">Portfolio ↗</a>
            </nav>
          </div>
          <div className="mt-12 select-none text-center font-display text-[clamp(4rem,17vw,13rem)] font-extrabold leading-[0.8] tracking-[-0.03em] text-outline transition-all duration-700 hover:text-gradient hover:[-webkit-text-stroke:0px]" aria-hidden>
            YS LABS
          </div>
          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-line pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-mute sm:flex-row">
            <span>© 2026 YS Labs, Indore</span>
            <span>Built by Yash Sharma</span>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("#top");
              }}
              className="flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              Back to top
              <ArrowUp className="size-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
