import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.yslabs.xyz"),
  title: "YS Labs — Technology That Moves Your Business Forward",
  description:
    "We build intelligent digital solutions, custom software, AI-powered systems and business automation tools that help businesses grow, operate smarter and move faster.",
  keywords: [
    "YS Labs",
    "website development Indore",
    "software development",
    "ERP systems",
    "CRM",
    "AI solutions",
    "business automation",
    "app development",
  ],
  openGraph: {
    type: "website",
    url: "https://www.yslabs.xyz/",
    siteName: "YS Labs",
    title: "YS Labs — Technology That Moves Your Business Forward",
    description:
      "We build intelligent digital solutions, custom software, AI-powered systems and business automation tools that help businesses grow, operate smarter and move faster.",
  },
  twitter: {
    card: "summary_large_image",
    title: "YS Labs — Technology That Moves Your Business Forward",
    description:
      "We build intelligent digital solutions, custom software, AI-powered systems and business automation tools that help businesses grow, operate smarter and move faster.",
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
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-white font-sans text-ink antialiased">
        <SmoothScroll />
        <ScrollProgress />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
