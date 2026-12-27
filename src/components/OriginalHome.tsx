import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import About from "@/components/About";
import Contact from "@/components/Contact";

/* Sabse pehli YS Labs UI (original lime green, 22 Dec restored, 26647b9). */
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
      <Contact />
    </div>
  );
}
