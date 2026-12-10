import Nav from "@/components/Nav";
import Background from "@/components/Background";
import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Thread from "@/components/Thread";

export default function Home() {
  return (
    <main className="relative">
      <Background />
      <Thread />
      <Nav />
      <Hero />
      <Capabilities />
      <Services />
      <Work />
      <Process />
      <About />
      <Contact />
    </main>
  );
}
