/**
 * src/lib/content.ts — SINGLE SOURCE OF TRUTH for all site content.
 *
 * Every section on the site (nav, hero, about, work, services, contact,
 * footer) renders from this file. Components must not hardcode copy.
 *
 * ADMIN-READY: the admin panel (built later) will edit this data via
 * Supabase / API and replace this file as the source. Until then, edit
 * content here and the whole site updates.
 */
import {
  AppWindow,
  Bot,
  Code2,
  Database,
  Globe,
  Users,
  type LucideIcon,
} from "lucide-react";

/* ---------------------------------- contact --------------------------------- */

export const EMAIL = "team.yslabs@gmail.com";
export const PHONE_DISPLAY = "+91 92019 80161";
export const PHONE_TEL = "tel:+919201980161";
export const WHATSAPP_DISPLAY = "98268 75811";
export const WHATSAPP_URL = "https://wa.me/919826875811";

/* ------------------------------------ nav ----------------------------------- */

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const NAV_CTA_LABEL = "Let's Talk";

/* ----------------------------------- hero ----------------------------------- */

/* Igloo-style hero: quiet outline wordmark + the interactive YS mark
   (see IglooMark.tsx) with HUD annotations around it. The mark is the
   hero — the headline shouts nothing. */
export const HERO_WORDMARK = "YS Labs";
export const HERO_TAGLINE = "We build digital experiences.";
export const HERO_TAGLINE_EMPHASIS = "digital experiences";
export const HERO_CTA_PRIMARY = "Let's Talk";
export const HERO_CTA_SECONDARY = "Explore our apps";
export const HERO_SCROLL_CUE = "Scroll to explore";
export const HERO_EXPLODE_HINT = "Hover / tap the mark";

export type HudItem = {
  text: string;
  /** corner/edge around the mark: tl tr l r bl br */
  side: "tl" | "tr" | "l" | "r" | "bl" | "br";
};

/** Real facts only — HUD-style annotations pointing at the mark. */
export const HERO_HUD: HudItem[] = [
  { text: "EST. 2026", side: "tl" },
  { text: "Based in Indore", side: "tr" },
  { text: "React & Next.js", side: "l" },
  { text: "06 Services", side: "r" },
  { text: "04 Products", side: "bl" },
  { text: "24×7 WhatsApp AI", side: "br" },
];

export type HeroPillar = { label: string; desc: string };
export const HERO_PILLARS: HeroPillar[] = [
  { label: "Strategy", desc: "Brand & Digital Strategy" },
  { label: "Engineering", desc: "Scalable Web Applications" },
  { label: "Design", desc: "Immersive Interfaces" },
];

export type Stat = { value: string; count?: number; label: string };
export const HERO_STATS: Stat[] = [
  { value: "06", count: 6, label: "Services, done properly" },
  { value: "04", count: 4, label: "Live products" },
  { value: "24×7", label: "AI support on WhatsApp" },
  { value: "01", count: 1, label: "Team that answers you" },
];

/* ---------------------------------- marquee --------------------------------- */

export const MARQUEE_ROW_1 = [
  "Website Development",
  "ERP Systems",
  "CRM",
  "Custom Web Apps",
  "AI Chatbots",
  "WhatsApp Automation",
  "Software Development",
];

export const MARQUEE_ROW_2 = ["YS Labs", "Websites", "Apps", "AI Tools", "Indore"];

/* ----------------------------------- about ---------------------------------- */

export const ABOUT_INDEX = "01";
export const ABOUT_LABEL = "About";
export const ABOUT_TITLE = "Small team. Real support.";
export const ABOUT_PARAGRAPHS = [
  "YS Labs is a small software team from Indore, operating at the intersection of design, technology, and strategy. We build tools and experiences that are bold, reliable, and uncompromising.",
  "Founded on precision. Driven by impact. We work mainly with local businesses and schools — the kind of places that still run on paper registers and phone calls. We understand the actual work first, then build the smallest tool that does it well, and stay available when something needs fixing.",
];
export const ABOUT_RUN_BY = "Run by Yash Sharma — BTech, Medicaps University, Indore";

export const ABOUT_PROMISES = [
  "Built for your workflow, not a template",
  "You own your data and your tool",
  "Fast, honest support on WhatsApp",
  "Clear pricing, no hidden costs",
];

/* ----------------------------------- work ----------------------------------- */

export type WorkItem = {
  index: string;
  name: string;
  version?: string;
  category: string;
  tagline: string;
  desc: string;
  href: string;
  featured?: boolean;
  cta: string;
};

export const WORK_INDEX = "02";
export const WORK_LABEL = "Our work";
export const WORK_TITLE = "Tools we've built. Live today.";
export const WORK_INTRO = "Apps we built and run ourselves. Try them — they are live.";

export const WORK: WorkItem[] = [
  {
    index: "01",
    name: "YS Store",
    category: "App Store",
    tagline: "Every app, in one place",
    desc: "Browse and install all our apps from the YS Store.",
    href: "/store",
    featured: true,
    cta: "Visit YS Store",
  },
  {
    index: "02",
    name: "Life Game",
    version: "v2.11.7",
    category: "Simulation · Casual",
    tagline: "Small steps, every day",
    desc: "Turn everyday habits into a game — XP, streaks and levels.",
    href: "/lifegame",
    cta: "Open app",
  },
  {
    index: "03",
    name: "MathMitra",
    version: "v1.2.4",
    category: "Education · Learning",
    tagline: "Every maths formula. One app.",
    desc: "A free formula library for first-year engineering students, with an AI Tutor.",
    href: "/MathMitra",
    cta: "Open app",
  },
  {
    index: "04",
    name: "Staff Manager",
    version: "v3.0.0",
    category: "Productivity · Business",
    tagline: "Attendance, salary & payments",
    desc: "Daily and monthly pay, with Excel export — in one place.",
    href: "/staffmanager/",
    cta: "Open app",
  },
];

/* --------------------------------- services --------------------------------- */

export type Service = {
  index: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  tags: string[];
};

export const SERVICES_INDEX = "03";
export const SERVICES_LABEL = "What we do";
export const SERVICES_TITLE = "Six services. Done properly.";
export const SERVICES_INTRO =
  "No jargon, no hidden costs. Pick what your business needs — we build it, set it up, and stay on WhatsApp when you need us.";
export const SERVICES_ENQUIRE_LABEL = "Enquire";

export const SERVICES: Service[] = [
  {
    index: "01",
    icon: Globe,
    title: "Website Development",
    desc: "Fast, mobile-friendly websites for your business or school — built to load quickly and easy to update.",
    tags: ["Business sites", "School sites", "Landing pages"],
  },
  {
    index: "02",
    icon: Database,
    title: "ERP Systems",
    desc: "One system for your daily operations — records, billing and reports, instead of scattered registers and sheets.",
    tags: ["Records", "Billing", "Reports"],
  },
  {
    index: "03",
    icon: Users,
    title: "CRM",
    desc: "Keep track of every customer and lead in one place, with follow-ups so no enquiry is forgotten.",
    tags: ["Leads", "Follow-ups", "Inbox"],
  },
  {
    index: "04",
    icon: AppWindow,
    title: "Custom Web Applications",
    desc: "Tools built for your exact workflow — attendance, fees, stock, or anything else you run on paper today.",
    tags: ["Attendance", "Fees", "Stock"],
  },
  {
    index: "05",
    icon: Bot,
    title: "AI Chatbots & WhatsApp Automation",
    desc: "An AI assistant on your WhatsApp business number that answers customers, captures leads and books meetings — 24×7.",
    tags: ["WhatsApp bot", "Lead capture", "24×7"],
  },
  {
    index: "06",
    icon: Code2,
    title: "Software Development",
    desc: "Custom software, from idea to launch — including setup, training and ongoing support.",
    tags: ["Idea to launch", "Training", "Support"],
  },
];

/* ---------------------------------- contact --------------------------------- */

export const CONTACT_INDEX = "04";
export const CONTACT_LABEL = "Contact";
export const CONTACT_TITLE = "Ready to build?";
export const CONTACT_INTRO =
  "Tell us what you need — a website, an app, or an AI assistant for your business. We reply on WhatsApp.";
export const CONTACT_CTA_TITLE = "Have a project in mind?";
export const CONTACT_CTA_SUB = "Message us — it takes a minute.";
export const CONTACT_CTA_LABEL = "Chat on WhatsApp";
export const CONTACT_BASED_LINE =
  "Based in Indore · Available for select projects · Est. 2026";

/* ---------------------------------- footer ---------------------------------- */

export const FOOTER_ABOUT =
  "Websites, apps & AI tools for real businesses. Built in Indore, supported on WhatsApp.";
export const FOOTER_PILLS = ["Next.js", "TypeScript", "Tailwind"];
export const FOOTER_COPYRIGHT = "© 2026 YS Labs — Built with React & Next.js";
export const FOOTER_CREDIT = "Built by Yash Sharma";

/* ------------------------------ how we work ------------------------------- */

export const HOW_WE_WORK_LABEL = "HOW WE WORK";
export const HOW_WE_WORK_TITLE = "How we work.";

export type WorkStep = { title: string; desc: string };

export const HOW_WE_WORK: WorkStep[] = [
  {
    title: "Discover",
    desc: "We listen first — your work, your customers, and what is slow or broken today.",
  },
  {
    title: "Design",
    desc: "We sketch the simplest flow that fits how you actually work, not a bloated system.",
  },
  {
    title: "Build",
    desc: "We build it, set it up for you, and test it together before it goes live.",
  },
  {
    title: "Launch",
    desc: "We go live with you — and stay on WhatsApp when you need help.",
  },
];

/* ----------------------------------- faq ----------------------------------- */

export const FAQ_LABEL = "FAQ";
export const FAQ_TITLE = "Questions, answered.";

export type FaqItem = { q: string; a: string };

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "What services do you offer?",
    a: "Website development, ERP systems, CRM, custom web applications, AI chatbots & WhatsApp automation, and software development.",
  },
  {
    q: "How do I start a project?",
    a: `Message us on WhatsApp at ${WHATSAPP_DISPLAY} or email ${EMAIL} — tell us what you need and we will take it from there.`,
  },
  {
    q: "Do you work with schools?",
    a: "Yes — we build websites, ERP and CRM systems for schools and small businesses in Indore.",
  },
  {
    q: "Where are you based?",
    a: "Indore, India. We take on select projects and support everything we build on WhatsApp.",
  },
];

/* ------------------------------ tech stack -------------------------------- */

export const TECH_MARQUEE_LABEL = "Built with";
export const TECH_STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Supabase",
  "Flutter",
  "Dart",
];

/* --------------------------- scroll / back to top -------------------------- */

export const BACK_TO_TOP_LABEL = "Back to top";
