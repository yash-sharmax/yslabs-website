import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Fraunces, Inter, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

/* Main studio UI headings (yslabs.xyz). Body stays Inter. */
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const SITE_URL = "https://www.yslabs.xyz";
const SITE_TITLE = "YS Labs — Websites, Apps & AI Tools";
const SITE_DESCRIPTION =
  "YS Labs is a small software team from Indore. We build websites, ERP systems, CRM, custom web apps, and AI chatbots & WhatsApp automation — and we support what we build.";

export const viewport: Viewport = {
  themeColor: "#d4ff3f",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "YS Labs",
    "YS Labs Indore",
    "website development Indore",
    "website development company Indore",
    "ERP systems",
    "CRM",
    "custom web applications",
    "AI chatbot",
    "WhatsApp automation",
    "AI automation Indore",
    "software development",
  ],
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    siteName: "YS Labs",
    title: SITE_TITLE,
    description:
      "We build websites, apps & AI tools for real businesses. Small team from Indore, real support on WhatsApp.",
    locale: "en_IN",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "YS Labs — Websites, Apps & AI Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "We build websites, apps & AI tools for real businesses. Small team from Indore, real support on WhatsApp.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

/** Structured data: Organization + WebSite. Only real, verifiable facts. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "YS Labs",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/icon.png`,
      description: SITE_DESCRIPTION,
      email: "team.yslabs@gmail.com",
      telephone: "+91-9201980161",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Indore",
        addressRegion: "Madhya Pradesh",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-9201980161",
        email: "team.yslabs@gmail.com",
        contactType: "customer support",
        availableLanguage: ["en", "hi"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "YS Labs",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const variant = process.env.NEXT_PUBLIC_UI_VARIANT;
  const defaultTheme = variant === "backup" ? "dark" : "light";
  const themeScript = `(function(){try{var t=new URLSearchParams(location.search).get("theme")||localStorage.getItem("yslabs-theme");if(t!=="dark"&&t!=="light")t="${defaultTheme}";document.documentElement.dataset.theme=t;document.documentElement.classList.toggle("dark",t==="dark");}catch(e){document.documentElement.dataset.theme="${defaultTheme}";}})();`;
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${fraunces.variable} ${inter.variable} ${sora.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
