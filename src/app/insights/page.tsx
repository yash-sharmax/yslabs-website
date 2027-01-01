import type { Metadata } from "next";
import { PageShell, InsightsPage } from "@/components/StudioHome";
import { OriginalShell, OriginalInsightsPage } from "@/components/OriginalHome";

const IS_BACKUP = process.env.NEXT_PUBLIC_UI_VARIANT === "backup";
const BRAND = IS_BACKUP ? "YS Labs" : "Knightstark Technologies";
const PAGE_TITLE = `Insights — ${BRAND}`;
const PAGE_DESCRIPTION = `Articles and updates from ${BRAND}. Coming soon.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: ['Knightstark Technologies insights'],
  alternates: { canonical: "https://www.yslabs.xyz/insights" },
  openGraph: {
    type: "website",
    url: "https://www.yslabs.xyz/insights",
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
      {backup ? (<OriginalShell><OriginalInsightsPage /></OriginalShell>) : (<PageShell><InsightsPage /></PageShell>)}
    </main>
  );
}
