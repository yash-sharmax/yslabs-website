import type { Metadata } from "next";
import { PageShell, ServicesPage } from "@/components/StudioHome";
import { OriginalShell, OriginalServicesPage } from "@/components/OriginalHome";

export const metadata: Metadata = {
  title: "Services — YS Labs",
  description: "Web development, ERP & CRM systems, custom apps and AI WhatsApp solutions from YS Labs, Indore.",
  alternates: { canonical: "https://www.yslabs.xyz/services" },
  openGraph: {
    type: "website",
    url: "https://www.yslabs.xyz/services",
    siteName: "YS Labs",
    images: [{ url: "/og-v2.png", width: 1200, height: 630, alt: "YS Labs — Websites, Apps & AI Tools" }],
  },
};

export default function Page() {
  const backup = process.env.NEXT_PUBLIC_UI_VARIANT === "backup";
  return (
    <main className="relative">
      {backup ? (<OriginalShell><OriginalServicesPage /></OriginalShell>) : (<PageShell><ServicesPage /></PageShell>)}
    </main>
  );
}
