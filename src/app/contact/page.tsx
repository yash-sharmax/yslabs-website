import type { Metadata } from "next";
import { ContactForm, PageShell, Why } from "@/components/StudioHome";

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
        <section className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 [&>*]:min-w-0 lg:grid-cols-2 lg:px-10">
          <ContactForm />
          <Why />
        </section>
      </PageShell>
    </main>
  );
}
