"use client";

import { useState } from "react";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ServiceShuffle from "@/components/ServiceShuffle";
import About from "@/components/About";
import Work from "@/components/Work";
import Services from "@/components/Services";
import HowWeWork from "@/components/HowWeWork";
import Faq from "@/components/Faq";
import TechMarquee from "@/components/TechMarquee";
import Contact from "@/components/Contact";
import ChapterNav from "@/components/ChapterNav";
import { Wipe } from "@/components/Reveal";

export default function Home() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <main className="relative">
      <Preloader onDone={() => setIntroDone(true)} />
      <Nav />
      {/* Scroll journey: on tall desktop viewports the hero is pinned in a
          145vh track while the content slides up over it (see globals.css);
          on phones and short screens this is plain normal flow. The logo
          is untouched — the real ys-mark.png in the nav/preloader/footer. */}
      <div id="hero-pin" className="hero-pin-track relative">
        <div id="top" className="hero-pin-sticky">
          <Hero start={introDone} />
        </div>
      </div>
      {/* Chapters — solid ink + blueprint grid so they slide over the
          receding hero as one continuous story. */}
      <div className="journey-content blueprint-grid relative z-10 bg-ink">
        <ServiceShuffle />
        <Wipe>
          <About />
        </Wipe>
        <Wipe>
          <Work />
        </Wipe>
        <Wipe>
          <Services />
        </Wipe>
        <HowWeWork />
        <Faq />
        <TechMarquee />
        <Wipe>
          <Contact />
        </Wipe>
      </div>
      <ChapterNav />
    </main>
  );
}
