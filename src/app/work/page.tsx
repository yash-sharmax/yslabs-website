import type { Metadata } from "next";
import { PageShell, WorkPage } from "@/components/StudioHome";
import { OriginalShell, OriginalWorkPage } from "@/components/OriginalHome";

const IS_BACKUP = process.env.NEXT_PUBLIC_UI_VARIANT === "backup";
const BRAND = IS_BACKUP ? "YS Labs" : "Knightstark Technologies";
const PAGE_TITLE = `Work — ${BRAND}`;
const PAGE_DESCRIPTION = `Live products by ${BRAND}: Staff Manager, MathMitra and Life Game.`;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: ['Knightstark Technologies work', 'Staff Manager', 'MathMitra', 'Life Game'],
  alternates: { canonical: "https://www.yslabs.xyz/work" },
  openGraph: {
    type: "website",
    url: "https://www.yslabs.xyz/work",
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
      {backup ? (<OriginalShell><OriginalWorkPage /></OriginalShell>) : (<PageShell><WorkPage /></PageShell>)}
    </main>
  );
}
