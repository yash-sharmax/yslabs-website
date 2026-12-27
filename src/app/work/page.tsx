import type { Metadata } from "next";
import { PageShell, WorkPage } from "@/components/StudioHome";

export const metadata: Metadata = {
  title: "Work — YS Labs",
  description: "Live products by YS Labs: Staff Manager, MathMitra, YS Store and Life Game.",
  alternates: { canonical: "https://www.yslabs.xyz/work" },
  openGraph: {
    type: "website",
    url: "https://www.yslabs.xyz/work",
    siteName: "YS Labs",
    images: [{ url: "/og-v2.png", width: 1200, height: 630, alt: "YS Labs — Websites, Apps & AI Tools" }],
  },
};

export default function Page() {
  return (
    <main className="relative">
      <PageShell>
        <WorkPage />
      </PageShell>
    </main>
  );
}
