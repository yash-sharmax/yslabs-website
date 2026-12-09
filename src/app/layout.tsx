import type { Metadata } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import Background from "@/components/Background";
import Cursor from "@/components/Cursor";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.yslabs.xyz"),
  title: "YS Labs — We Build Digital Experiences",
  description:
    "YS Labs is a small software team from Indore. We build websites, ERP systems, CRM, custom web apps, and AI chatbots & WhatsApp automation — and we support what we build.",
  keywords: [
    "YS Labs",
    "website development Indore",
    "ERP systems",
    "CRM",
    "custom web applications",
    "AI chatbot",
    "WhatsApp automation",
    "software development",
  ],
  openGraph: {
    type: "website",
    url: "https://www.yslabs.xyz/",
    siteName: "YS Labs",
    title: "YS Labs — We Build Digital Experiences",
    description:
      "We build websites, apps & AI tools for real businesses. Small team from Indore, real support on WhatsApp.",
  },
  twitter: {
    card: "summary_large_image",
    title: "YS Labs — We Build Digital Experiences",
    description:
      "We build websites, apps & AI tools for real businesses. Small team from Indore, real support on WhatsApp.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="grain min-h-screen bg-ink font-sans text-paper antialiased">
        <Background />
        <ScrollProgress />
        <Cursor />
        <SmoothScroll />
        <BackToTop />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
