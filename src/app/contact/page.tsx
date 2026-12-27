import type { Metadata } from "next";
import { ContactPage, PageShell } from "@/components/StudioHome";

export const metadata: Metadata = {
  title: "Contact — YS Labs",
  description: "Tell YS Labs what you want to build. Your message comes straight to our email.",
  alternates: { canonical: "https://www.yslabs.xyz/contact" },
  openGraph: {
    type: "website",
    url: "https://www.yslabs.xyz/contact",
    siteName: "YS Labs",
    images: [{ url: "/og-v2.png", width: 1200, height: 630, alt: "YS Labs — Websites, Apps & AI Tools" }],
  },
};

export default function Page() {
  return (
    <main className="relative">
      <PageShell>
        <ContactPage />
      </PageShell>
    </main>
  );
}
