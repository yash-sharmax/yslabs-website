import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Services from "@/components/Services";
import TechExperience from "@/components/TechExperience";
import Process from "@/components/Process";
import Work from "@/components/Work";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";

/**
 * Homepage — sections in the spec order:
 * Nav (layout) → Hero → Introduction → Services → Featured Technology
 * Experience → How We Work → Featured Projects → Why Choose Us →
 * Contact / CTA → Footer (layout).
 */
export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <TechExperience />
      <Process />
      <Work />
      <WhyUs />
      <Contact />
    </>
  );
}
