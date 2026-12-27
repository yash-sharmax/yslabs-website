"use client";
import Nav from "@/components/original/Nav";
import Hero from "@/components/original/Hero";
import Marquee from "@/components/original/Marquee";
import Services from "@/components/original/Services";
import Work from "@/components/original/Work";
import Process from "@/components/original/Process";
import About from "@/components/original/About";
import Contact from "@/components/original/Contact";
import { Reveal, SectionHead } from "@/components/original/Reveal";
import { WhatsAppFloat } from "@/components/StudioHome";

/* Backup UI: sabse pehli original lime UI, main site wali saari
   cheezein isme bhi — Kavya chat + alag WhatsApp button, contact
   form (optional fields, Web3Forms), agency footer merged bottom,
   card hover, asli thumbnails, YS Store removed, Insights coming
   soon (English, khali — Yash dalega tab dalega). */
function Insights() {
  return (
    <section id="insights" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <SectionHead
        index="05"
        label="Insights"
        title={
          <>
            Notes from{" "}
            <em className="font-serif font-semibold italic text-lime">the lab.</em>
          </>
        }
      />
      <Reveal delay={0.1}>
        <div className="mt-12 rounded-2xl border border-line bg-panel p-8 text-center sm:p-12">
          <p className="font-display text-3xl font-extrabold tracking-tight text-paper">
            Coming soon
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-mute">
            Articles and updates from YS Labs will be published here.
          </p>
        </div>
      </Reveal>
    </section>
  );
}

export function OriginalShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="theme-original grain min-h-screen bg-ink text-paper">
      <Nav />
      <div className="pt-16 sm:pt-[72px]">{children}</div>
      <WhatsAppFloat />
    </div>
  );
}

/* Backup tabs = main site functionality: har tab ka apna page,
   backup UI ke hi sections ke saath. */
export function OriginalServicesPage() {
  return (<><Services /><Process /><Contact /></>);
}
export function OriginalWorkPage() {
  return (<><Work /><About /><Contact /></>);
}
export function OriginalInsightsPage() {
  return (<><Insights /><Contact /></>);
}
export function OriginalContactPage() {
  return <Contact />;
}

export default function OriginalHome() {
  return (
    <div className="theme-original grain min-h-screen bg-ink text-paper">
      <Nav />
      <Hero />
      <Marquee />
      <Services />
      <Work />
      <Process />
      <About />
      <Insights />
      <Contact />
      <WhatsAppFloat />
    </div>
  );
}
