import type { Metadata } from "next";
import { PageShell, ServicesPage } from "@/components/StudioHome";
import { OriginalShell, OriginalServicesPage } from "@/components/OriginalHome";

const IS_BACKUP = process.env.NEXT_PUBLIC_UI_VARIANT === "backup";
const BRAND = IS_BACKUP ? "YS Labs" : "Knightstark Technologies";
const PAGE_TITLE = `Services — ${BRAND}`;
const PAGE_DESCRIPTION = `Web development, ERP & CRM systems, custom apps and AI WhatsApp solutions from ${BRAND}, Indore.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: ['Knightstark Technologies services', 'website development Indore', 'ERP CRM Indore', 'AI WhatsApp automation'],
  alternates: { canonical: "https://www.yslabs.xyz/services" },
  openGraph: {
    type: "website",
    url: "https://www.yslabs.xyz/services",
    siteName: BRAND,
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    locale: "en_IN",
    images: [{ url: IS_BACKUP ? "/og-v2.png" : "/og-knightstark.png", width: 1200, height: 630, alt: `${BRAND} — Websites, Apps & AI Tools` }],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [IS_BACKUP ? "/og-v2.png" : "/og-knightstark.png"],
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
