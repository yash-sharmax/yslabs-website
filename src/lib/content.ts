/**
 * src/lib/content.ts — SINGLE SOURCE OF TRUTH for all site content.
 *
 * Corporate redesign (branch redesign-corporate): every section and page
 * renders from this file. Components must not hardcode copy.
 *
 * CONTENT INTEGRITY: only real YS Labs facts are used (services, the four
 * real products, real contact details, Indore, Est. 2026). Nothing is
 * invented — no client names, testimonials, statistics or achievements.
 */
import {
  Bot,
  ClipboardList,
  Code2,
  Compass,
  Database,
  Globe,
  Layers,
  Rocket,
  Search,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/* ---------------------------------- contact --------------------------------- */

export const EMAIL = "team.yslabs@gmail.com";
export const PHONE_DISPLAY = "+91 92019 80161";
export const PHONE_TEL = "tel:+919201980161";
export const WHATSAPP_DISPLAY = "98268 75811";
export const WHATSAPP_NUMBER = "919826875811";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const GITHUB_URL = "https://github.com/yash-sharmax";
export const BASED_LINE = "Based in Indore, India · Est. 2026";

/* ------------------------------------ nav ----------------------------------- */

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Solutions", href: "/#experience" },
  { label: "Our Work", href: "/#work" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const NAV_CTA_LABEL = "Let's Talk";

/* ----------------------------------- hero ----------------------------------- */

export const HERO_HEADLINE = "Technology That Moves Your Business Forward.";
export const HERO_DESC =
  "We build intelligent digital solutions, custom software, AI-powered systems and business automation tools that help businesses grow, operate smarter and move faster.";
export const HERO_CTA_PRIMARY = "Explore Our Services";
export const HERO_CTA_SECONDARY = "Discuss Your Project";
export const HERO_SCROLL_CUE = "Scroll to explore";
export const HERO_EYEBROW = "YS Labs — Software & Technology";

/**
 * Pinned hero scrub stages. Stage 0 is the full introduction (headline,
 * description, CTAs). Stages 1–3 are short honest captions that crossfade
 * as the scroll-scrubbed 3D sequence advances — "like a video playing
 * as you scroll". No invented claims.
 */
export type HeroScrubStage = { label: string; title: string; caption: string };
export const HERO_SCRUB_STAGES: HeroScrubStage[] = [
  { label: "Intro", title: HERO_HEADLINE, caption: HERO_DESC },
  {
    label: "We build",
    title: "We build.",
    caption: "Custom software, websites, ERP & CRM — built around how your business really works.",
  },
  {
    label: "We design",
    title: "We design.",
    caption: "Interfaces and experiences that are clear, fast, and easy to use.",
  },
  {
    label: "We deliver",
    title: "We deliver.",
    caption: "Tested, launched, and supported after go-live — on WhatsApp.",
  },
];

/* ------------------------------ introduction -------------------------------- */

export const INTRO_HEADING =
  "Turning Complex Challenges Into Smart Digital Solutions.";
export const INTRO_DESC =
  "We combine software engineering, artificial intelligence and modern technology to create practical solutions that solve real business problems.";
export const INTRO_EXTRA =
  "YS Labs is a small software team from Indore. We work mainly with local businesses and schools — the kind of places that still run on paper registers and phone calls. We understand the actual work first, then build the smallest tool that does it well, and stay available when something needs fixing.";

export type ValueProp = { icon: LucideIcon; title: string; desc: string };
export const VALUE_PROPS: ValueProp[] = [
  {
    icon: Sparkles,
    title: "Innovation-Driven Development",
    desc: "Modern tools, applied where they actually help — not technology for its own sake.",
  },
  {
    icon: Target,
    title: "Business-Focused Solutions",
    desc: "Built around how your business really works, not a generic template.",
  },
  {
    icon: Layers,
    title: "Scalable Technology",
    desc: "Systems that start small and grow with you, without needing to be rebuilt.",
  },
];

/* --------------------------------- services --------------------------------- */

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  longDesc: string;
  points: string[];
};

export const SERVICES_HEADING = "Technology Solutions Built Around Your Needs.";
export const SERVICES_DESC =
  "From websites and custom software to intelligent automation, we help transform ideas into functional digital products.";

export const SERVICES: Service[] = [
  {
    slug: "website-development",
    icon: Globe,
    title: "Website Development",
    desc: "Modern websites and powerful web applications.",
    longDesc:
      "Fast, mobile-friendly websites for your business or school — built to load quickly, look professional, and be easy to update. From a simple business website to a full web application.",
    points: [
      "Business and school websites",
      "Mobile-friendly, fast loading",
      "Easy to update and maintain",
    ],
  },
  {
    slug: "software-development",
    icon: Code2,
    title: "Software Development",
    desc: "Custom software designed around business requirements.",
    longDesc:
      "Custom software, from idea to launch — designed around your requirements, built, tested, and supported after delivery. We handle setup and training too.",
    points: [
      "Built for your exact workflow",
      "Idea to launch, including setup",
      "Training and ongoing support",
    ],
  },
  {
    slug: "erp-crm-solutions",
    icon: Database,
    title: "ERP & CRM Solutions",
    desc: "Integrated systems for managing business operations.",
    longDesc:
      "One system for your daily operations — records, billing and reports, instead of scattered registers and sheets. And a single place to track every customer and lead, with follow-ups so no enquiry is forgotten.",
    points: [
      "Records, billing and reports in one place",
      "Customer and lead tracking",
      "Follow-ups so nothing is forgotten",
    ],
  },
  {
    slug: "ai-solutions",
    icon: Bot,
    title: "AI Solutions",
    desc: "Intelligent applications, assistants and AI integrations.",
    longDesc:
      "AI assistants that work for your business — including AI chatbots on your WhatsApp business number that answer customers, capture leads and book meetings, 24×7.",
    points: [
      "AI chatbots & WhatsApp automation",
      "Lead capture and meeting booking",
      "Available 24×7",
    ],
  },
  {
    slug: "business-automation",
    icon: Workflow,
    title: "Business Automation",
    desc: "Automated workflows and business processes.",
    longDesc:
      "Automated workflows for the repetitive work — messages, reminders, follow-ups and record-keeping — so your team spends time on the work that matters.",
    points: [
      "Automated messages and reminders",
      "Follow-up workflows",
      "Less manual, repetitive work",
    ],
  },
  {
    slug: "application-development",
    icon: Smartphone,
    title: "Application Development",
    desc: "Android, iOS and cross-platform applications.",
    longDesc:
      "Cross-platform mobile apps built with Flutter — one codebase for Android and iOS. Our own apps (Life Game, MathMitra and Staff Manager) are built this way and run live today.",
    points: [
      "Android and iOS from one codebase",
      "Built with Flutter",
      "Our own apps run live today",
    ],
  },
  {
    slug: "digital-solutions",
    icon: Layers,
    title: "Digital Solutions",
    desc: "Digital transformation and business digitization.",
    longDesc:
      "Moving your business from paper registers and phone calls to simple digital tools — attendance, fees, stock, enquiries — digitized step by step, without disruption.",
    points: [
      "Paper processes digitized step by step",
      "Attendance, fees, stock and enquiries",
      "Practical, not overwhelming",
    ],
  },
  {
    slug: "technical-consulting",
    icon: Compass,
    title: "Technical Consulting",
    desc: "Technical planning, architecture and solution design.",
    longDesc:
      "Not sure what to build? We help you plan — what you actually need, what it should do, and the simplest technical approach to get there before any code is written.",
    points: [
      "Understand your requirements first",
      "Clear technical approach and plan",
      "Honest advice on what to build",
    ],
  },
];

/* ------------------------- featured tech experience ------------------------- */

export const EXPERIENCE_HEADING = "Beyond Traditional Software.";
export const EXPERIENCE_DESC =
  "Three capabilities, one connected approach to building digital products.";

export type Experience = {
  index: string;
  eyebrow: string;
  title: string;
  desc: string;
  visual: "neural" | "automation" | "ecosystem";
};

export const EXPERIENCES: Experience[] = [
  {
    index: "01",
    eyebrow: "Artificial Intelligence",
    title: "Intelligence That Understands Your Business.",
    desc: "AI assistants that answer customers, capture leads and keep working while you focus on the business itself.",
    visual: "neural",
  },
  {
    index: "02",
    eyebrow: "Intelligent Automation",
    title: "Automate Processes. Unlock Possibilities.",
    desc: "Workflows that move information on their own — messages, reminders and follow-ups, without manual chasing.",
    visual: "automation",
  },
  {
    index: "03",
    eyebrow: "Connected Digital Systems",
    title: "One Connected Ecosystem. Endless Possibilities.",
    desc: "Websites, apps and AI tools that share the same data — one connected system instead of scattered tools.",
    visual: "ecosystem",
  },
];

/* ------------------------------- how we work -------------------------------- */

export const PROCESS_HEADING = "From Idea to Implementation.";
export const PROCESS_DESC =
  "A simple, honest process — you always know what is happening and what comes next.";

export type ProcessStep = {
  index: string;
  icon: LucideIcon;
  title: string;
  desc: string;
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    icon: Search,
    title: "Understand",
    desc: "We understand your requirements and business challenges.",
  },
  {
    index: "02",
    icon: ClipboardList,
    title: "Plan",
    desc: "We define the solution, features and technical approach.",
  },
  {
    index: "03",
    icon: Code2,
    title: "Develop",
    desc: "Our team builds and tests the solution.",
  },
  {
    index: "04",
    icon: Rocket,
    title: "Deliver",
    desc: "We implement the solution and support the agreed delivery process.",
  },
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
  cta: string;
};

export const WORK_HEADING = "Turning Ideas Into Reality.";
export const WORK_DESC =
  "Explore selected digital projects and solutions developed by our team.";

export const WORK: WorkItem[] = [
  {
    index: "01",
    name: "YS Store",
    category: "App Store",
    tagline: "Every app, in one place",
    desc: "Browse and install all our apps from the YS Store.",
    href: "/store",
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

/* ------------------------------- why choose us ------------------------------ */

export const WHY_HEADING = "Technology With a Purpose.";
export const WHY_DESC =
  "We are a small team, and that is the point — you talk to the people who actually build your product, and we stay responsible for it after it goes live.";

export type WhyFeature = { icon: LucideIcon; title: string; desc: string };
export const WHY_FEATURES: WhyFeature[] = [
  {
    icon: Target,
    title: "Business-Centric Approach",
    desc: "We start from your work and your customers — not from a feature list.",
  },
  {
    icon: Wrench,
    title: "Custom-Built Solutions",
    desc: "Built for your workflow, not a template. You own your data and your tool.",
  },
  {
    icon: Layers,
    title: "Modern Technology Stack",
    desc: "React, Next.js, TypeScript, Flutter and Supabase — modern tools, used where they fit.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Architecture",
    desc: "Systems that start small and grow with you, without needing to be rebuilt.",
  },
];

/* ---------------------------------- contact --------------------------------- */

export const CONTACT_HEADING = "Have an Idea? Let's Build Something Meaningful.";
export const CONTACT_DESC =
  "Whether you're planning a new digital product, improving business operations or exploring AI-powered solutions, our team is ready to understand your vision.";
export const CONTACT_CTA_PRIMARY = "Start a Project";
export const CONTACT_CTA_SECONDARY = "Contact Our Team";
export const CONTACT_FORM_TITLE = "Send an enquiry";
export const CONTACT_FORM_NOTE =
  "Fill in the form and it opens WhatsApp with your enquiry ready to send — no account needed.";

export const SERVICE_OPTIONS = SERVICES.map((s) => s.title);

/* ---------------------------------- footer ---------------------------------- */

export const FOOTER_ABOUT =
  "YS Labs builds websites, custom software, AI tools and business systems for real businesses — from Indore, supported on WhatsApp.";
export const FOOTER_QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];
export const FOOTER_SERVICES = SERVICES.slice(0, 5).map((s) => ({
  label: s.title,
  href: `/services/${s.slug}`,
}));
export const FOOTER_COPYRIGHT = "© 2026 YS Labs. All rights reserved.";

/* ---------------------------------- about page ------------------------------ */

export const ABOUT_HEADING = "A small team building useful software.";
export const ABOUT_INTRO =
  "YS Labs is a small software team from Indore, run by Yash Sharma — BTech, Medicaps University, Indore. We build websites, custom software, AI tools and business systems for local businesses and schools.";
export const ABOUT_APPROACH_TITLE = "How we approach every project";
export const ABOUT_APPROACH_DESC =
  "We listen first — your work, your customers, and what is slow or broken today. Then we design the simplest flow that fits how you actually work, build it, test it together with you, and stay available on WhatsApp after it goes live.";
export const ABOUT_VISION_TITLE = "Our vision";
export const ABOUT_VISION_DESC =
  "To help the businesses and schools around us run on modern, simple tools — without needing a big budget or a big team to maintain them.";
