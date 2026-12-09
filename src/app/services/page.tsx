import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Services from "@/components/Services";
import { SERVICES_DESC, SERVICES_HEADING } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services — YS Labs",
  description:
    "Website development, software development, ERP & CRM solutions, AI solutions, business automation, application development, digital solutions and technical consulting — from YS Labs, Indore.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Services" title={SERVICES_HEADING} desc={SERVICES_DESC} />
      <Services />
    </>
  );
}
