import type { Metadata } from "next";
import { PageShell, WorkPage } from "@/components/StudioHome";
import { OriginalShell, OriginalWorkPage } from "@/components/OriginalHome";

export const metadata: Metadata = {
  title: "Work — YS Labs",
  description: "Live products by YS Labs: Staff Manager, MathMitra and Life Game.",
  alternates: { canonical: "https://www.yslabs.xyz/work" },
  openGraph: {
    type: "website",
    url: "https://www.yslabs.xyz/work",
    siteName: "YS Labs",
    images: [{ url: "/og-v2.png", width: 1200, height: 630, alt: "YS Labs — Websites, Apps & AI Tools" }],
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
