import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Cinzel, Fraunces, Inter, JetBrains_Mono, Sora } from "next/font/google";
import "./globals.css";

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

const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], weight: ["500","600","700","800"], display: "swap" });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], weight: ["400","500","600","700","800"], display: "swap" });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], weight: ["400","500","600","700"], style: ["normal","italic"], display: "swap" });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], weight: ["400","500"], display: "swap" });

const IS_BACKUP = process.env.NEXT_PUBLIC_UI_VARIANT === "backup";
const SITE_URL = IS_BACKUP ? "https://yslabs-backup-ui.vercel.app" : "https://www.yslabs.xyz";
/* Main site rebranded to Knightstark Technologies (1 Jan 2027).
   Backup variant keeps its original YS Labs branding untouched. */
const BRAND = IS_BACKUP ? "YS Labs" : "Knightstark Technologies";
const SITE_TITLE = IS_BACKUP
  ? "YS Labs — Websites, Apps & AI Tools"
  : "Knightstark Technologies — Websites, Apps & AI Tools | Indore";
const SITE_DESCRIPTION = IS_BACKUP
  ? "YS Labs is a small software team from Indore. We build websites, ERP systems, CRM, custom web apps, and AI chatbots & WhatsApp automation — and we support what we build."
  : "Knightstark Technologies is a software team from Indore founded by Yash Sharma. We build websites, ERP systems, CRM, custom web apps, and AI chatbots & WhatsApp automation — Strength, Honor, Excellence.";
const OG_IMAGE = IS_BACKUP ? "/og-v2.png" : "/og-knightstark.png";

export const viewport: Viewport = {
  themeColor: IS_BACKUP ? "#8fce00" : "#060606",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: IS_BACKUP ? [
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
  ] : [
    "Knightstark Technologies",
    "Knightstark Technologies Indore",
    "Knightstark",
    "Yash Sharma",
    "website development Indore",
    "website development company Indore",
    "ERP systems",
    "CRM",
    "custom web applications",
    "AI chatbot",
    "WhatsApp automation",
    "AI automation Indore",
    "software development company Indore",
  ],
  authors: IS_BACKUP ? undefined : [{ name: "Yash Sharma" }],
  creator: BRAND,
  publisher: BRAND,
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  icons: {
    icon: IS_BACKUP ? "/ys-logo-icon.png" : "/knightstark-icon.png",
    shortcut: IS_BACKUP ? "/ys-logo-icon.png" : "/knightstark-icon.png",
    apple: IS_BACKUP ? "/ys-logo-icon.png" : "/knightstark-icon.png",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    siteName: BRAND,
    title: SITE_TITLE,
    description:
      "We build websites, apps & AI tools for real businesses. Small team from Indore, real support on WhatsApp.",
    locale: "en_IN",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `${BRAND} — Websites, Apps & AI Tools`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description:
      "We build websites, apps & AI tools for real businesses. Small team from Indore, real support on WhatsApp.",
    images: [OG_IMAGE],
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
      name: BRAND,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}${IS_BACKUP ? "/ys-logo-mark.png" : "/knightstark-logo.jpg"}`,
      slogan: IS_BACKUP ? undefined : "Strength • Honor • Excellence",
      founder: IS_BACKUP ? undefined : { "@type": "Person", name: "Yash Sharma" },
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
      name: BRAND,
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
  const defaultTheme = IS_BACKUP ? "light" : "dark";
  const themeScript = `(function(){try{var t=new URLSearchParams(location.search).get("theme")||localStorage.getItem("knightstark-theme")||localStorage.getItem("yslabs-theme");if(t!=="dark"&&t!=="light")t="${defaultTheme}";document.documentElement.dataset.theme=t;document.documentElement.classList.toggle("dark",t==="dark");}catch(e){document.documentElement.dataset.theme="${defaultTheme}";}})();`;
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${cinzel.variable} ${sora.variable} ${bricolage.variable} ${fraunces.variable} ${jetbrains.variable}`}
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
