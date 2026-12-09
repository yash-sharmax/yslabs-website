"use client";

import { useState } from "react";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Work from "@/components/Work";
import Services from "@/components/Services";
import Contact from "@/components/Contact";

export default function Home() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <main className="relative">
      <Preloader onDone={() => setIntroDone(true)} />
      <Nav />
      <Hero start={introDone} />
      <Marquee />
      <About />
      <Work />
      <Services />
      <Contact />
    </main>
  );
}
