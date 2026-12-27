import type { Metadata } from "next";
import { PageShell, InsightsPage } from "@/components/StudioHome";

export const metadata: Metadata = {
  title: "Insights — YS Labs",
  description: "Articles and updates from YS Labs. Coming soon.",
  alternates: { canonical: "https://www.yslabs.xyz/insights" },
  openGraph: {
    type: "website",
    url: "https://www.yslabs.xyz/insights",
    siteName: "YS Labs",
    images: [{ url: "/og-v2.png", width: 1200, height: 630, alt: "YS Labs — Websites, Apps & AI Tools" }],
  },
};

export default function Page() {
  return (
    <main className="relative">
      <PageShell>
        <InsightsPage />
      </PageShell>
    </main>
  );
}
