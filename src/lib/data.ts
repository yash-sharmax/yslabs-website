import {
  Globe,
  Database,
  Users,
  AppWindow,
  Bot,
  Code2,
  type LucideIcon,
} from "lucide-react";

export const WHATSAPP_URL = "https://wa.me/919826875811?text=Hi%20Kavya%2C%20I%20want%20to%20know%20about%20Knightstark%20Technologies%20services.";
export const PHONE_DISPLAY = "+91 92019 80161";
export const PHONE_TEL = "tel:+919201980161";
/* Backup variant keeps its original email; main site uses Knightstark. */
export const EMAIL =
  process.env.NEXT_PUBLIC_UI_VARIANT === "backup"
    ? "team.yslabs@gmail.com"
    : "knightstarktechnologies@gmail.com";

export type Service = {
  index: string;
  icon: LucideIcon;
  title: string;
  desc: string;
  tags: string[];
};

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

export type WorkItem = {
  index: string;
  name: string;
  version?: string;
  category: string;
  tagline: string;
  desc: string;
  href: string;
  thumb: string;
};

export const WORK: WorkItem[] = [
  {
    index: "01",
    name: "Life Game",
    version: "v2.11.7",
    category: "Simulation · Casual",
    tagline: "Small steps, every day",
    desc: "Turn everyday habits into a game — XP, streaks and levels.",
    href: "/lifegame",
    thumb: "/work/lifegame.jpg",
  },
  {
    index: "02",
    name: "MathMitra",
    version: "v1.2.4",
    category: "Education · Learning",
    tagline: "Every maths formula. One app.",
    desc: "A free formula library for first-year engineering students, with an AI Tutor.",
    href: "/MathMitra",
    thumb: "/work/mathmitra.jpg",
  },
  {
    index: "03",
    name: "Staff Manager",
    version: "v3.1.1",
    category: "Productivity · Business",
    tagline: "Attendance, salary & payments",
    desc: "Daily and monthly pay, with Excel export — in one place.",
    href: "/staffmanager/",
    thumb: "/work/staffmanager.jpg",
  },
];

export const PROCESS = [
  {
    index: "01",
    title: "Tell us what you need",
    desc: "Message us on WhatsApp — a website, an app, or an AI assistant for your business.",
  },
  {
    index: "02",
    title: "We build it for your workflow",
    desc: "Not a template. We understand the actual work first, then build the smallest tool that does it well.",
  },
  {
    index: "03",
    title: "Setup + training",
    desc: "We set it up on your number and your accounts, and show your team how to use it.",
  },
  {
    index: "04",
    title: "Support on WhatsApp",
    desc: "Something breaks or needs changing? You talk to the person who built it, not a sales desk.",
  },
];

export const MARQUEE_ITEMS = [
  "Website Development",
  "ERP Systems",
  "CRM",
  "Custom Web Apps",
  "AI Chatbots",
  "WhatsApp Automation",
  "Software Development",
];
