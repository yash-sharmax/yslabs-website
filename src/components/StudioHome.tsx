"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, BarChart3, Bot, Check,
  Database, Globe, Layers, Mail, Menu, Plus, SendHorizonal,
  ChevronDown, Clock3, GraduationCap, MapPin, MessageCircle, Phone,
  Play, Rocket, ShieldCheck, Smartphone, Sparkles, Store, Trash2, Users, X, Zap,
} from "lucide-react";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, PROCESS, SERVICES as ALL_SERVICES, WHATSAPP_URL } from "@/lib/data";
import YsLogo from "@/components/YsLogo";
import ThemeToggle from "@/components/ThemeToggle";

const LIME = "#8fce00";
const INK = "#0b0c0a";

function Logo() {
  return (
    <a href="/" aria-label="YS Labs — Learn, Build, Innovate">
      <YsLogo tagline />
    </a>
  );
}

const NAV = [
  ["Home", "/"], ["Services", "/services"], ["Work", "/work"],
  ["Insights", "/insights"], ["Contact", "/contact"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="studio-header sticky top-0 z-50 border-b border-black/10">
      <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between gap-4 px-5 lg:px-10">
        <Logo />
        <nav className="hidden items-center gap-1 text-[14px] font-medium lg:flex" aria-label="Main">
          {NAV.map(([label, href]) => (
            <a key={label} href={href}
              className="relative flex items-center gap-1 rounded-full px-3.5 py-2 transition hover:bg-black/5"
              data-active={pathname === href || undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle className="border-black/15 hover:bg-black/5" />
          <a href="/contact" className="hidden items-center gap-3 rounded-full py-2 pl-5 pr-2 text-[14px] font-semibold text-white sm:flex" style={{ background: INK }}>
            Start a Project
            <span className="flex h-8 w-8 items-center justify-center rounded-full text-black" style={{ background: LIME }}><ArrowUpRight size={17} /></span>
          </a>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 lg:hidden">
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-black/10 px-5 py-3 lg:hidden" aria-label="Mobile">
          {NAV.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-[16px] font-semibold hover:bg-black/5">{label}</a>
          ))}
          <a href="/contact" onClick={() => setOpen(false)} className="mt-2 flex items-center justify-center gap-2 rounded-full py-3.5 font-semibold text-white" style={{ background: INK }}>
            Start a Project <ArrowUpRight size={17} />
          </a>
        </nav>
      )}
    </header>
  );
}

/* CSS dashboard mock inside hero image panel (real product: Staff Manager) */
function DashboardMock() {
  return (
    <div className="absolute inset-0 flex" style={{ background: "linear-gradient(135deg,#20241c,#11140e 60%)" }}>
      <div className="hidden w-[22%] flex-col gap-2 border-r border-white/10 p-4 sm:flex">
        <div className="mb-2 text-[13px] font-extrabold text-white">Y<span style={{ color: LIME }}>L</span> <span className="font-semibold text-white/70">Staff Manager</span></div>
        {["Dashboard", "Attendance", "Salary", "Payments", "Reports"].map((x, i) => (
          <div key={x} className="rounded-lg px-2.5 py-2 text-[11px] font-medium" style={i === 0 ? { background: LIME, color: INK } : { color: "rgba(255,255,255,.65)" }}>{x}</div>
        ))}
      </div>
      <div className="flex-1 p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[15px] font-bold text-white">Attendance Overview</div>
            <div className="text-[11px] text-white/50">Daily &amp; monthly pay, in one place</div>
          </div>
          <span className="rounded-full px-2.5 py-1 text-[10px] font-bold" style={{ background: LIME }}>LIVE</span>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {[["Present today", "—"], ["Payroll", "Excel export"], ["PIN lock", "On"]].map(([a, b]) => (
            <div key={a} className="rounded-xl border border-white/10 bg-white/5 p-3">
              <div className="text-[10px] text-white/50">{a}</div>
              <div className="mt-1 text-[13px] font-bold text-white">{b}</div>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="mb-2 flex justify-between text-[10px] text-white/50"><span>Weekly attendance</span><span style={{ color: LIME }}>Staff Manager v3.1.1</span></div>
          <div className="flex h-16 items-end gap-1.5">
            {[38, 55, 44, 70, 62, 85, 76, 95, 82, 100, 90, 98].map((h, i) => (
              <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: i % 3 === 2 ? "rgba(255,255,255,.35)" : LIME }} />
            ))}
          </div>
        </div>
        <div className="mt-3 space-y-1.5">
          {[["Worker attendance marked", "Today"], ["Salary sheet exported", "Excel"], ["Payment recorded", "Done"]].map(([a, b]) => (
            <div key={a} className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-[11px] text-white/80">
              <span className="flex items-center gap-2"><Check size={13} style={{ color: LIME }} />{a}</span><span className="text-white/45">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="studio-glow pointer-events-none absolute -right-40 top-24 hidden h-[560px] w-[560px] rounded-full sm:block" />
      <div className="relative mx-auto grid max-w-[1440px] gap-12 [&>*]:min-w-0 px-5 pb-14 pt-10 lg:grid-cols-[1.05fr_1fr] lg:px-10 lg:pb-16 lg:pt-14">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/60 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em]">
            <span className="h-2 w-2 rounded-full" style={{ background: LIME }} />
            DIGITAL PRODUCT STUDIO — INDORE, INDIA
          </span>
          <h1 className="mt-6 text-[clamp(30px,8.6vw,54px)] font-extrabold leading-[0.98] tracking-[-0.035em] lg:text-[52px] xl:text-[68px] 2xl:text-[76px]">
            We Build<br />
            Digital{" "}
            <span className="relative inline-block">Products
              <svg className="absolute -bottom-1 left-0 w-full" height="10" viewBox="0 0 300 10" preserveAspectRatio="none" aria-hidden>
                <path d="M3 8 C 90 2, 210 2, 297 6" stroke={LIME} strokeWidth="5" fill="none" strokeLinecap="round" />
              </svg>
            </span><br />
            That Scale<span style={{ color: LIME }}>.</span>
          </h1>
          <p className="mt-6 max-w-[520px] text-[16px] leading-relaxed text-black/65">
            YSLABS is a small software team from Indore crafting high-performance
            websites, ERP &amp; CRM systems, apps and AI WhatsApp tools for real
            businesses and schools.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="/work" className="keep-dark-text flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold" style={{ background: LIME }}>
              Explore Our Work <ArrowUpRight size={18} />
            </a>
            <a href="/store" className="flex items-center gap-2.5 rounded-full border border-black/20 bg-white/70 px-5 py-3.5 text-[15px] font-semibold">
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-black/30"><Play size={11} fill="currentColor" /></span>
              See It Live <span className="text-black/45">YS Store</span>
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {["SM", "MM", "LG", "YS"].map((x, i) => (
                  <span key={x} className="flex h-10 w-10 items-center justify-center rounded-full border-2 text-[11px] font-extrabold"
                    style={{ borderColor: "var(--studio-bg)", background: i % 2 ? INK : LIME, color: i % 2 ? LIME : INK }}>{x}</span>
                ))}
              </div>
              <div className="text-[13px] leading-tight">
                <span className="font-bold">Live products</span><br />
                <span className="text-black/55">you can open today</span>
              </div>
            </div>
            <div className="hidden h-9 w-px bg-black/15 sm:block" />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] font-bold tracking-wide text-black/70">
              <span>STAFF MANAGER</span><span>MathMitra</span><span>Life Game</span><span>YS STORE</span>
            </div>
          </div>
        </div>

        <div className="relative min-h-[440px] min-w-0 lg:min-h-[540px]">
          <div className="absolute inset-x-0 top-10 bottom-10 overflow-hidden rounded-[28px] shadow-2xl sm:left-14">
            <DashboardMock />
          </div>
          <div className="absolute left-0 top-0 w-[210px] rounded-2xl bg-white p-4 shadow-xl">
            <span className="studio-soft flex h-9 w-9 items-center justify-center rounded-full"><Sparkles size={17} /></span>
            <div className="mt-2.5 text-[14px] font-bold">Product Launched</div>
            <div className="text-[12px] text-black/55">Staff Manager — attendance &amp; salary</div>
            <div className="mt-3 flex h-9 items-end gap-1">
              {[30, 45, 38, 60, 52, 78, 95].map((h, i) => (
                <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: LIME }} />
              ))}
            </div>
          </div>
          <div className="keep-dark-text absolute right-2 top-52 flex items-center gap-2 rounded-full px-4 py-2.5 sm:top-14 text-[12px] font-extrabold tracking-wide shadow-lg" style={{ background: LIME }}>
            <Sparkles size={15} /> UI/UX • WEB • MOBILE • AI
          </div>
          <div className="absolute bottom-0 left-0 w-[240px] rounded-2xl p-4 shadow-xl sm:left-2" style={{ background: INK }}>
            <svg viewBox="0 0 200 56" className="w-full" aria-hidden>
              <polyline points="0,48 30,40 55,44 85,28 115,34 145,16 175,20 200,4" fill="none" stroke={LIME} strokeWidth="2.5" />
            </svg>
            <div className="mt-2 flex items-center justify-between text-white">
              <span className="text-[13px] font-semibold">4 Live Products</span>
              <ArrowUpRight size={16} style={{ color: LIME }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: INK }}>
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-10 gap-y-3 px-5 py-5 text-white lg:px-10">
          <span className="text-[15px]"><b className="text-[20px]" style={{ color: LIME }}>4</b> Live Products Shipped</span>
          <span className="hidden h-6 w-px bg-white/25 md:block" />
          <span className="text-[15px]"><b className="text-[20px]">ERP • CRM • AI</b> WhatsApp Tools</span>
          <span className="text-[15px]"><b className="text-[20px]">Web + Mobile</b> Apps</span>
          <span className="flex items-center gap-2 text-[15px]"><Globe size={18} style={{ color: LIME }} /><b className="text-[20px]">Indore</b> India</span>
          <a href="/contact" className="ml-auto flex items-center gap-3 text-[14px] font-medium">
            Built for schools &amp; businesses
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/40"><ArrowRight size={15} /></span>
          </a>
        </div>
      </div>
    </section>
  );
}

const SERVICE_CARDS = [
  { icon: Layers, title: "Web Development", desc: "High-speed, scalable websites & web apps built with modern stacks.", tags: ["React", "Next.js", "Node"], lime: true },
  { icon: Database, title: "ERP & CRM Systems", desc: "Records, billing, leads and follow-ups — one system instead of scattered sheets.", tags: ["Records", "Billing", "Reports"] },
  { icon: Smartphone, title: "Custom Apps", desc: "Tools built for your exact workflow — attendance, fees, stock and more.", tags: ["Flutter", "Web Apps", "PWA"] },
  { icon: Bot, robot: true, title: "AI & WhatsApp Solutions", desc: "AI chatbots on your WhatsApp number that answer customers and capture leads 24×7.", tags: ["AI Chatbots", "WhatsApp", "Automation"] },
];

export function Services({ preview = false }: { preview?: boolean }) {
  return (
    <section id="services" className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-[300px_1fr]">
        <div>
          <p className="flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] text-black/60">
            <span className="h-px w-5" style={{ background: LIME }} /> WHAT WE DO
          </p>
          <h2 className="mt-4 text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em]">
            Services built<br />for what&rsquo;s{" "}
            <span className="relative inline-block">next.
              <svg className="absolute -bottom-0.5 left-0 w-full" height="7" viewBox="0 0 120 7" preserveAspectRatio="none" aria-hidden>
                <path d="M2 5 C 40 1, 85 1, 118 4" stroke={LIME} strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-black/60">
            From idea to launch and beyond — we combine strategy, design and
            technology under one roof.
          </p>
          <a href={preview ? "/services" : "/contact"} className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold text-white" style={{ background: INK }}>
            {preview ? "Read more" : "Start a Project"} <ArrowRight size={16} />
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICE_CARDS.map((s) => (
            <a key={s.title} href="/contact"
              className={`group relative flex min-h-[270px] flex-col rounded-[22px] border border-black/10 p-6 transition hover:-translate-y-1 hover:shadow-xl ${s.lime ? "keep-dark-text" : "studio-card"}`}
              style={s.lime ? { background: LIME } : undefined}>
              <span className={`flex h-12 w-12 items-center justify-center rounded-full ${s.lime ? "" : "studio-soft"}`} style={"robot" in s && s.robot ? { background: INK } : s.lime ? { background: "rgba(0,0,0,.08)" } : undefined}>
                {"robot" in s && s.robot ? <KavyaAvatar size={44} plain /> : <s.icon size={22} />}
              </span>
              <h3 className="mt-5 text-[19px] font-extrabold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-black/65">{s.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {s.tags.map((t) => (
                  <span key={t} className="rounded-full border border-black/15 px-2.5 py-1 text-[11px] font-medium">{t}</span>
                ))}
              </div>
              <span className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center rounded-full text-white transition group-hover:rotate-45" style={{ background: INK }}>
                <ArrowUpRight size={16} />
              </span>
            </a>
          ))}
        </div>
      </div>
      {!preview && (
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {ALL_SERVICES.map((sv) => (
            <div key={sv.title} className="studio-card rounded-[22px] border border-black/10 p-6">
              <p className="text-[12px] font-bold tracking-[0.18em] text-black/50">{sv.index}</p>
              <h3 className="mt-2 text-[20px] font-extrabold tracking-tight">{sv.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-black/65">{sv.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {sv.tags.map((t) => <span key={t} className="rounded-full border border-black/15 px-2.5 py-1 text-[11px] font-medium">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

type WorkCard = { name: string; cat: string; metric: string; metricLabel: string; href: string; kind: "web" | "mobile" | "ai"; visual: "dark" | "lime" | "store" };
const WORK_CARDS: WorkCard[] = [
  { name: "Staff Manager — Attendance & Salary", cat: "Web App / Business Tool", metric: "Live", metricLabel: "v3.1.1 · PIN lock", href: "/staffmanager/", kind: "web", visual: "dark" },
  { name: "MathMitra — Formula Library", cat: "Education / Learning App", metric: "v1.2.4", metricLabel: "Free for students", href: "/MathMitra", kind: "mobile", visual: "lime" },
  { name: "YS Store — Every App, One Place", cat: "App Store / Web", metric: "Open", metricLabel: "All YS Labs apps", href: "/store", kind: "web", visual: "store" },
  { name: "Life Game — Habit Game", cat: "Mobile / Simulation", metric: "v2.11.7", metricLabel: "XP · Streaks · Levels", href: "/lifegame", kind: "mobile", visual: "dark" },
];

function WorkVisual({ kind }: { kind: WorkCard["visual"] }) {
  if (kind === "lime") {
    return (
      <div className="flex h-full items-end justify-center gap-4 pt-6" style={{ background: `linear-gradient(160deg, ${LIME}, #6fa300)` }}>
        {[0, 1].map((i) => (
          <div key={i} className="w-[38%] rounded-t-[22px] border-[5px] border-black bg-white p-3 pb-0 shadow-xl" style={{ transform: `rotate(${i ? 3 : -3}deg) translateY(14px)` }}>
            <div className="text-[11px] font-bold">{i ? "Formulas" : "Today"}</div>
            <div className="mt-2 space-y-1.5">
              {[80, 60, 90, 50].map((w, j) => <div key={j} className="h-2 rounded-full" style={{ width: `${w}%`, background: j === 0 ? LIME : "#e5e5dc" }} />)}
            </div>
            <div className="mx-auto my-3 flex h-14 w-14 items-center justify-center rounded-full text-[12px] font-extrabold" style={{ background: `conic-gradient(${INK} 0 70%, #e5e5dc 70% 100%)`, color: "#fff" }}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white">AI</span>
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="h-full p-5" style={{ background: "linear-gradient(150deg,#191c14,#0b0c0a 65%)" }}>
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-extrabold text-white">Y<span style={{ color: LIME }}>L</span> <span className="font-medium text-white/60">{kind === "store" ? "YS Store" : "Dashboard"}</span></span>
        <span className="rounded-full px-2 py-0.5 text-[10px] font-bold" style={{ background: LIME }}>LIVE</span>
      </div>
      <svg viewBox="0 0 320 90" className="mt-4 w-full" aria-hidden>
        <polyline points="0,78 45,62 90,70 135,42 180,52 225,26 270,34 320,8" fill="none" stroke={LIME} strokeWidth="3" />
        {[45, 135, 225, 320].map((x, i) => <circle key={x} cx={x} cy={[62, 42, 26, 8][i]} r="4" fill={LIME} />)}
      </svg>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {(kind === "store" ? ["Apps", "Install", "Updates"] : ["Attendance", "Salary", "Reports"]).map((x) => (
          <div key={x} className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-2 text-[10px] text-white/70">{x}</div>
        ))}
      </div>
    </div>
  );
}

export function Work({ preview = false }: { preview?: boolean }) {
  const [filter, setFilter] = useState<"all" | WorkCard["kind"]>("all");
  const shown = WORK_CARDS.filter((w) => filter === "all" || w.kind === filter).slice(0, preview ? 3 : 4);
  const filters: [typeof filter, string][] = [["all", "All"], ["web", "Web"], ["mobile", "Mobile"], ["ai", "AI"]];
  return (
    <section id="work" className="studio-alt border-y border-black/10">
      <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] text-black/60">
              <span className="h-px w-5" style={{ background: LIME }} /> SELECTED WORK
            </p>
            <h2 className="mt-4 text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em]">Recent work,<br />real impact.</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a href={preview ? "/work" : "/store"} className="flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-bold text-white" style={{ background: INK }}>
              {preview ? "See more" : "View All Projects"} <ArrowUpRight size={16} />
            </a>
            {filters.map(([key, label]) => (
              <button key={key} onClick={() => setFilter(key)}
                className="rounded-full border border-black/15 px-4 py-2.5 text-[14px] font-semibold transition"
                style={filter === key ? { background: INK, color: "#fff" } : undefined}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className={`mt-10 grid gap-5 md:grid-cols-3 ${preview ? "" : "xl:grid-cols-4"}`}>
          {shown.map((w) => (
            <a key={w.name} href={w.href} {...(w.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className="group overflow-hidden rounded-[22px] border border-black/10 bg-white transition hover:-translate-y-1 hover:shadow-xl">
              <div className="h-[210px] overflow-hidden"><WorkVisual kind={w.visual} /></div>
              <div className="flex items-start justify-between gap-3 p-5">
                <div>
                  <h3 className="text-[16px] font-extrabold tracking-tight">{w.name}</h3>
                  <p className="mt-1 text-[13px] text-black/55">{w.cat}</p>
                </div>
                <div className="flex items-center gap-3 text-right">
                  <div>
                    <div className="text-[16px] font-extrabold">{w.metric}</div>
                    <div className="text-[11px] text-black/50">{w.metricLabel}</div>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition group-hover:rotate-45" style={{ background: LIME }}>
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}


/* Web3Forms: form message seedhe team.yslabs@gmail.com par aata hai.
   Access key public hai (form code me rehne ke liye hi hoti hai). */
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "c92d43c6-b677-4d67-b8e4-6f83c9444d3d";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [org, setOrg] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [preferred, setPreferred] = useState("Email");
  const [idea, setIdea] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  /* Services page se aaye to service pehle se chuna hua mile */
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("service");
    if (q && ALL_SERVICES.some((sv) => sv.title === q)) setService(q);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New enquiry — YS Labs website${service ? ` (${service})` : ""}`,
          from_name: "YS Labs Website",
          name,
          email,
          ...(phone.trim() ? { phone: phone.trim() } : {}),
          ...(org.trim() ? { organisation: org.trim() } : {}),
          ...(service ? { service } : {}),
          ...(budget ? { budget } : {}),
          ...(timeline ? { timeline } : {}),
          preferred_contact: preferred,
          message: idea,
        }),
      });
      const data = await res.json().catch(() => ({}));
      setStatus(res.ok && data.success ? "success" : "error");
    } catch { setStatus("error"); }
  };
  const input = "w-full rounded-xl border border-black/15 bg-transparent px-4 py-3 text-[15px] outline-none transition placeholder:text-black/40 focus:border-[#8fce00] focus:ring-2 focus:ring-[#8fce00]/25";
  const label = "mb-1.5 flex items-center gap-2 text-[13px] font-semibold";
  const optional = <span className="rounded-full bg-black/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-black/45">Optional</span>;
  return (
    <div className="studio-card rounded-[26px] border border-black/10 p-8 shadow-sm sm:p-10">
      <p className="flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] text-black/60">
        <span className="h-px w-5" style={{ background: LIME }} /> CONTACT
      </p>
      <h2 className="mt-4 text-[32px] font-extrabold leading-tight tracking-[-0.02em]">
        Let&rsquo;s turn your idea into a product.
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-black/60">
        Tell us what you want to build. Your message comes straight to our email —
        the optional fields just help us reply with a better plan.
      </p>
      {status === "success" ? (
        <div className="mt-7 rounded-2xl border border-black/10 px-6 py-8 text-center">
          <span className="keep-dark-text mx-auto flex h-14 w-14 items-center justify-center rounded-full" style={{ background: LIME }}>
            <Check size={26} strokeWidth={3} />
          </span>
          <p className="mt-4 text-[18px] font-extrabold">Message sent</p>
          <p className="mt-1 text-[14px] text-black/60">Thank you{name ? `, ${name.split(" ")[0]}` : ""}. We will reply on your {preferred.toLowerCase()}.</p>
          <button onClick={() => { setStatus("idle"); setIdea(""); }}
            className="mt-5 rounded-full border border-black/20 px-5 py-2.5 text-[14px] font-bold transition hover:bg-black/5">
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-7 flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cf-name" className={label}>Your name</label>
              <input id="cf-name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rahul Sharma" className={input} />
            </div>
            <div>
              <label htmlFor="cf-email" className={label}>Your email</label>
              <input id="cf-email" required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={input} />
            </div>
            <div>
              <label htmlFor="cf-phone" className={label}>Phone / WhatsApp {optional}</label>
              <input id="cf-phone" type="tel" autoComplete="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 ..." className={input} />
            </div>
            <div>
              <label htmlFor="cf-org" className={label}>Business / school name {optional}</label>
              <input id="cf-org" autoComplete="organization" value={org} onChange={(e) => setOrg(e.target.value)} placeholder="e.g. ABC School, Indore" className={input} />
            </div>
            <div>
              <label htmlFor="cf-service" className={label}>What do you need? {optional}</label>
              <select id="cf-service" value={service} onChange={(e) => setService(e.target.value)} className={input}>
                <option value="">Not sure yet</option>
                {ALL_SERVICES.map((sv) => <option key={sv.title} value={sv.title}>{sv.title}</option>)}
                <option value="Something else">Something else</option>
              </select>
            </div>
            <div>
              <label htmlFor="cf-budget" className={label}>Budget range {optional}</label>
              <select id="cf-budget" value={budget} onChange={(e) => setBudget(e.target.value)} className={input}>
                <option value="">Prefer not to say</option>
                <option>Under ₹10,000</option>
                <option>₹10,000 – ₹25,000</option>
                <option>₹25,000 – ₹50,000</option>
                <option>₹50,000+</option>
              </select>
            </div>
            <div>
              <label htmlFor="cf-timeline" className={label}>When do you need it? {optional}</label>
              <select id="cf-timeline" value={timeline} onChange={(e) => setTimeline(e.target.value)} className={input}>
                <option value="">No fixed date</option>
                <option>As soon as possible</option>
                <option>Within a month</option>
                <option>1–3 months</option>
                <option>Just exploring</option>
              </select>
            </div>
            <div>
              <span className={label}>Reply on {optional}</span>
              <div className="flex rounded-xl border border-black/15 p-1" role="radiogroup" aria-label="Preferred contact">
                {["Email", "WhatsApp", "Call"].map((x) => (
                  <button key={x} type="button" role="radio" aria-checked={preferred === x} onClick={() => setPreferred(x)}
                    className="flex-1 rounded-lg py-2 text-[13px] font-bold transition"
                    style={preferred === x ? { background: INK, color: "#fff" } : undefined}>
                    {x}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div>
            <label htmlFor="cf-msg" className={label}>What do you want to build?</label>
            <textarea id="cf-msg" required value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="A website, an app, an ERP system — tell us in a few lines..." rows={4} className={input} />
          </div>
          <button type="submit" disabled={status === "sending"}
            className="keep-dark-text flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold transition hover:brightness-105 disabled:opacity-60" style={{ background: LIME }}>
            {status === "sending" ? "Sending..." : "Send Message"} <ArrowRight size={17} />
          </button>
          {status === "error" && (
            <p className="text-[14px] text-red-600">
              Could not send. Please email us at <a className="font-bold underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          )}
          <p className="text-center text-[12px] text-black/45">Your details go only to our email. No spam, no sharing.</p>
        </form>
      )}
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-black/60">
        {["Free consultation", "Reply on email", "No commitment"].map((x) => (
          <span key={x} className="flex items-center gap-1.5"><Check size={15} style={{ color: LIME }} />{x}</span>
        ))}
      </div>
    </div>
  );
}

export function Why() {
  const why = [
    { icon: Zap, title: "Fast & Practical", desc: "Smallest useful version first, then we improve it with you." },
    { icon: ShieldCheck, title: "Quality First", desc: "Tested on real phones and real workflows before launch." },
    { icon: Users, title: "Direct Support", desc: "You talk to the person who built it, not a sales desk." },
    { icon: BarChart3, title: "Built for Your Workflow", desc: "Not a template — shaped around how your work actually runs." },
  ];
  return (
    <div>
      <p className="flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] text-black/60">
        <span className="h-px w-5" style={{ background: LIME }} /> WHY CHOOSE US
      </p>
      <h2 className="mt-4 text-[34px] font-extrabold tracking-[-0.02em]">A lab, not just an agency.</h2>
      <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
        {why.map((w) => (
          <div key={w.title} className="flex gap-4">
            <span className="keep-dark-text flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ background: LIME }}><w.icon size={22} /></span>
            <div>
              <h3 className="text-[16px] font-extrabold">{w.title}</h3>
              <p className="mt-1 text-[14px] leading-relaxed text-black/60">{w.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 rounded-full border border-black/20 bg-white px-5 py-3 text-[14px] font-bold">
          <Mail size={17} /> {EMAIL}
        </a>
      </div>
    </div>
  );
}

export function Insights({ preview = false }: { preview?: boolean }) {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10">
      <p className="flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] text-black/60">
        <span className="h-px w-5" style={{ background: LIME }} /> INSIGHTS
      </p>
      <h2 className="mt-4 text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em]">Insights</h2>
      <div className="studio-card mt-10 rounded-[22px] border border-dashed border-black/20 p-10 text-center">
        <p className="text-[20px] font-extrabold tracking-tight">Coming soon</p>
        <p className="mx-auto mt-2 max-w-[420px] text-[15px] leading-relaxed text-black/60">
          Articles and updates from YS Labs will be published here.
        </p>
        {preview && (
          <a href="/insights" className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold text-white" style={{ background: INK }}>
            View Insights <ArrowRight size={16} />
          </a>
        )}
      </div>
    </section>
  );
}

/* ---------- Har tab ka proper page (yslabsglobal jaisa structure, apni theme) ---------- */
function PageHero({ eyebrow, title, desc }: { eyebrow: string; title: React.ReactNode; desc: string }) {
  return (
    <section className="relative overflow-hidden">
      <div className="studio-glow pointer-events-none absolute -right-40 -top-24 hidden h-[480px] w-[480px] rounded-full sm:block" />
      <div className="relative mx-auto max-w-[1440px] px-5 pb-12 pt-12 lg:px-10 lg:pt-16">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] font-medium text-black/50">
          <a href="/" className="transition hover:text-black">Home</a>
          <span aria-hidden>/</span>
          <span className="font-bold text-black/80">{eyebrow}</span>
        </nav>
        <p className="mt-8 flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] text-black/60">
          <span className="h-px w-5" style={{ background: LIME }} /> {eyebrow.toUpperCase()}
        </p>
        <h1 className="mt-4 max-w-[820px] text-[clamp(34px,6vw,58px)] font-extrabold leading-[1.04] tracking-[-0.03em]">{title}</h1>
        <p className="mt-5 max-w-[640px] text-[16px] leading-relaxed text-black/65">{desc}</p>
      </div>
    </section>
  );
}

const SERVICE_INCLUDES: Record<string, string[]> = {
  "Website Development": ["Mobile-friendly, fast-loading pages", "Contact form straight to your email", "Google-ready SEO basics", "Easy updates after launch"],
  "ERP Systems": ["Records, billing and reports in one place", "Roles for owner, manager and staff", "Excel export for your accountant", "Works on phone and computer"],
  "CRM": ["Every lead and customer in one list", "Follow-up reminders", "WhatsApp enquiry capture", "Simple reports you can actually read"],
  "Custom Web Applications": ["Built around your exact workflow", "Attendance, fees, stock — your format", "PIN / login protection", "Training for your team"],
  "AI Chatbots & WhatsApp Automation": ["Answers customers 24×7 on WhatsApp", "Captures name, number and requirement", "Hands over to you for price and deals", "Also works as a chat on your website"],
  "Software Development": ["From idea to launch, one team", "Setup on your own accounts", "Training and handover", "Ongoing support on WhatsApp"],
};

export function ServicesPage() {
  const audiences = [
    { icon: GraduationCap, title: "Schools & institutes", desc: "Websites, fee and attendance systems, and enquiry handling for schools and coaching institutes." },
    { icon: Store, title: "Local businesses", desc: "Websites, billing, staff and customer systems for shops, clinics, agencies and service businesses." },
    { icon: Rocket, title: "Startups & creators", desc: "MVPs and tools built fast — the smallest useful version first, then improved with real users." },
  ];
  const faqs = [
    ["How much does it cost?", "It depends on what you need. Tell us on the contact form or WhatsApp — the first consultation is free, and we quote before any work starts. No hidden charges."],
    ["How long does it take?", "We build the smallest useful version first, so you start using it early, then we improve it with you step by step."],
    ["I already have a website / system. Can you improve it?", "Yes. We can look at what you have, fix what is slow or broken, and add what is missing — you do not always need to start from zero."],
    ["What support do I get after launch?", "Setup and training are included. After that, you talk directly to the person who built it on WhatsApp — not a sales desk."],
  ];
  return (
    <>
      <PageHero eyebrow="Services"
        title={<>End-to-end technology, built around how you work.</>}
        desc="From websites and ERP/CRM systems to AI WhatsApp automation — one team across the technology your business or school depends on." />
      <section className="mx-auto max-w-[1440px] px-5 pb-16 lg:px-10">
        <div className="flex flex-wrap gap-2">
          {ALL_SERVICES.map((sv) => (
            <a key={sv.title} href={`#service-${sv.index}`}
              className="rounded-full border border-black/15 px-4 py-2 text-[13px] font-semibold transition hover:border-black/40">
              {sv.title}
            </a>
          ))}
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {ALL_SERVICES.map((sv) => (
            <article key={sv.title} id={`service-${sv.index}`}
              className="studio-card group scroll-mt-28 rounded-[24px] border border-black/10 p-7 transition hover:-translate-y-1 hover:shadow-xl sm:p-8">
              <div className="flex items-start justify-between">
                <span className={`flex h-[52px] w-[52px] items-center justify-center rounded-2xl ${sv.title.startsWith("AI Chatbots") ? "" : "studio-soft"}`} style={sv.title.startsWith("AI Chatbots") ? { background: INK } : undefined}>{sv.title.startsWith("AI Chatbots") ? <KavyaAvatar size={48} plain /> : <sv.icon size={24} />}</span>
                <span className="text-[13px] font-extrabold tracking-[0.18em] text-black/35">{sv.index}</span>
              </div>
              <h2 className="mt-5 text-[22px] font-extrabold tracking-tight">{sv.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-black/65">{sv.desc}</p>
              <ul className="mt-5 space-y-2">
                {(SERVICE_INCLUDES[sv.title] ?? []).map((x) => (
                  <li key={x} className="flex items-start gap-2 text-[14px] text-black/75">
                    <Check size={16} className="mt-0.5 shrink-0" style={{ color: LIME }} />{x}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {sv.tags.map((t) => <span key={t} className="rounded-full border border-black/15 px-2.5 py-1 text-[11px] font-medium">{t}</span>)}
                </div>
                <a href={`/contact?service=${encodeURIComponent(sv.title)}`}
                  className="flex items-center gap-1.5 text-[14px] font-bold transition hover:gap-2.5">
                  Start with this <ArrowRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="text-white" style={{ background: INK }}>
        <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10">
          <p className="flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] text-white/50">
            <span className="h-px w-5" style={{ background: LIME }} /> HOW IT WORKS
          </p>
          <h2 className="mt-4 max-w-[640px] text-[36px] font-extrabold leading-tight tracking-[-0.02em]">
            One process, in four simple stages.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {PROCESS.map((st) => (
              <div key={st.index} className="rounded-[22px] border border-white/10 bg-white/5 p-6">
                <p className="text-[28px] font-extrabold" style={{ color: LIME }}>{st.index}</p>
                <h3 className="mt-3 text-[17px] font-extrabold">{st.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/65">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10">
        <p className="flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] text-black/60">
          <span className="h-px w-5" style={{ background: LIME }} /> WHO WE BUILD FOR
        </p>
        <h2 className="mt-4 text-[36px] font-extrabold tracking-[-0.02em]">Shaped around your kind of work.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {audiences.map((a) => (
            <div key={a.title} className="studio-card rounded-[22px] border border-black/10 p-7">
              <span className="keep-dark-text flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: LIME }}><a.icon size={22} /></span>
              <h3 className="mt-4 text-[18px] font-extrabold">{a.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-black/65">{a.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[320px_1fr]">
          <div>
            <p className="flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] text-black/60">
              <span className="h-px w-5" style={{ background: LIME }} /> FAQ
            </p>
            <h2 className="mt-4 text-[32px] font-extrabold leading-tight tracking-[-0.02em]">Questions, answered.</h2>
            <div className="mt-3 flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full" style={{ background: INK }}><KavyaAvatar size={44} plain /></span>
              <p className="text-[15px] leading-relaxed text-black/60">
                Something else on your mind? Ask Kavya on WhatsApp or send the contact form.
              </p>
            </div>
          </div>
          <div className="divide-y divide-black/10 border-y border-black/10">
            {faqs.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-extrabold [&::-webkit-details-marker]:hidden">
                  {q}
                  <ChevronDown size={19} className="shrink-0 transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 max-w-[680px] text-[15px] leading-relaxed text-black/65">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const WORK_DETAIL: Record<string, string> = {
  "Staff Manager — Attendance & Salary": "Daily and monthly pay for staff, with PIN lock and Excel export — built for a real business workflow and live today.",
  "MathMitra — Formula Library": "Every first-year engineering maths formula in one free app, with an AI Tutor for students.",
  "YS Store — Every App, One Place": "Browse and install all YS Labs apps from one store page.",
  "Life Game — Habit Game": "Turn everyday habits into a game — XP, streaks and levels that keep you going.",
};

export function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Work"
        title={<>Live products, real impact.</>}
        desc="Everything below is built by YS Labs and live right now — open any of them and try it yourself. This is the same care we bring to client work." />
      <section className="mx-auto max-w-[1440px] px-5 pb-16 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-2">
          {WORK_CARDS.map((w) => (
            <article key={w.name} className="group overflow-hidden rounded-[24px] border border-black/10 bg-white transition hover:-translate-y-1 hover:shadow-xl">
              <div className="h-[260px] overflow-hidden"><WorkVisual kind={w.visual} /></div>
              <div className="p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide" style={{ background: LIME }}>{w.metric}</span>
                  <span className="text-[12px] font-semibold text-black/50">{w.metricLabel}</span>
                  <span className="ml-auto text-[12px] font-semibold text-black/50">{w.cat}</span>
                </div>
                <h2 className="mt-4 text-[22px] font-extrabold tracking-tight">{w.name}</h2>
                <p className="mt-2 text-[15px] leading-relaxed text-black/65">{WORK_DETAIL[w.name]}</p>
                <a href={w.href} className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold text-white transition hover:gap-3" style={{ background: INK }}>
                  Open live product <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="studio-card mt-12 flex flex-wrap items-center justify-between gap-6 rounded-[24px] border border-black/10 p-8 sm:p-10">
          <div className="max-w-[560px]">
            <h2 className="text-[26px] font-extrabold tracking-tight">Want something like this for your business?</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-black/65">
              A website, an app, or an AI assistant on your WhatsApp number — tell us what you are building toward.
            </p>
          </div>
          <a href="/contact" className="keep-dark-text flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold transition hover:brightness-105" style={{ background: LIME }}>
            Start a Project <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </>
  );
}

export function InsightsPage() {
  return (
    <>
      <PageHero eyebrow="Insights"
        title={<>Insights</>}
        desc="Articles and updates from YS Labs will be published here." />
      <section className="mx-auto max-w-[1440px] px-5 pb-20 lg:px-10">
        <div className="studio-card rounded-[24px] border border-dashed border-black/20 px-8 py-16 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full" style={{ background: INK }}><KavyaAvatar size={58} plain /></span>
          <p className="mt-5 text-[22px] font-extrabold tracking-tight">Coming soon</p>
          <p className="mx-auto mt-2 max-w-[420px] text-[15px] leading-relaxed text-black/60">
            We are working on our first articles. Until then, see what we build
            on the Work page, or talk to Kavya.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="/work" className="flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold text-white" style={{ background: INK }}>
              See our work <ArrowRight size={16} />
            </a>
            <a href="/contact" className="flex items-center gap-2 rounded-full border border-black/20 px-5 py-3 text-[14px] font-bold">
              Contact us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  const cards = [
    { icon: Mail, title: "Email us", line: EMAIL, href: `mailto:${EMAIL}`, note: "Form messages land here too" },
    { icon: Phone, title: "Call us", line: PHONE_DISPLAY, href: PHONE_TEL, note: "Indore, Madhya Pradesh, India" },
    { icon: MessageCircle, robot: true, title: "WhatsApp — Kavya", line: "+91 98268 75811", href: `${WHATSAPP_URL}?text=${encodeURIComponent("Hi Kavya, I want to know about YS Labs services.")}`, note: "AI assistant, answers 24×7" },
    { icon: MapPin, title: "Based in", line: "Indore, India", href: undefined, note: "Working with businesses & schools" },
  ];
  return (
    <>
      <PageHero eyebrow="Contact"
        title={<>Tell us what you&rsquo;re building toward.</>}
        desc="Book a free consultation. We start by understanding how your work runs, then design the technology that moves it forward." />
      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-16 [&>*]:min-w-0 lg:grid-cols-[1.25fr_1fr] lg:px-10">
        <ContactForm />
        <div>
          <div className="grid gap-4 sm:grid-cols-2">
            {cards.map((c) => {
              const inner = (
                <>
                  <span className="keep-dark-text flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: "robot" in c && c.robot ? INK : LIME }}>{"robot" in c && c.robot ? <KavyaAvatar size={44} plain /> : <c.icon size={20} />}</span>
                  <p className="mt-4 text-[13px] font-bold uppercase tracking-[0.12em] text-black/50">{c.title}</p>
                  <p className="mt-1 break-words text-[16px] font-extrabold">{c.line}</p>
                  <p className="mt-1 text-[13px] text-black/55">{c.note}</p>
                </>
              );
              const cls = "studio-card block rounded-[20px] border border-black/10 p-6 transition hover:-translate-y-0.5 hover:shadow-lg";
              return c.href
                ? <a key={c.title} href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className={cls}>{inner}</a>
                : <div key={c.title} className={cls}>{inner}</div>;
            })}
          </div>
          <div className="mt-4 flex items-start gap-3 rounded-[20px] border border-black/10 p-6">
            <Clock3 size={20} className="mt-0.5 shrink-0" style={{ color: LIME }} />
            <p className="text-[14px] leading-relaxed text-black/65">
              <b className="text-black/85">What happens next?</b> We read your message,
              reply on your preferred contact, and suggest the smallest useful
              first step — with a clear quote before any work starts.
            </p>
          </div>
          <div className="mt-10">
            <Why />
          </div>
        </div>
      </section>
    </>
  );
}


export function Footer() {
  const col = "text-[13px] font-bold uppercase tracking-[0.14em] text-white/45";
  const link = "text-[14px] text-white/70 transition hover:text-white";
  return (
    <footer className="relative overflow-hidden text-white" style={{ background: INK }}>
      {/* Lime glow */}
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-[0.16] blur-[110px]" style={{ background: LIME }} />
      {/* CTA band */}
      <div className="relative">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-5 py-12 lg:px-10">
          <div className="max-w-[560px]">
            <h2 className="text-[30px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[36px]">
              Tell us what you&rsquo;re building toward.
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-white/60">
              We start by understanding how your work runs, then build the
              technology that moves it forward.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="/contact" className="keep-dark-text flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold transition hover:brightness-110" style={{ background: LIME }}>
              Start a Project <ArrowUpRight size={17} />
            </a>
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-[15px] font-semibold transition hover:bg-white/10">
              <Mail size={16} /> {EMAIL}
            </a>
          </div>
        </div>
      </div>
      {/* Link columns */}
      <div className="relative mx-auto grid max-w-[1440px] gap-10 px-5 pb-4 pt-6 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.2fr] lg:px-10">
        <div>
          <a href="/" aria-label="YS Labs — Learn, Build, Innovate" className="inline-block rounded-2xl bg-white px-3 py-2 text-black">
            <YsLogo tagline />
          </a>
          <p className="mt-5 max-w-[280px] text-[14px] leading-relaxed text-white/60">
            Websites, apps &amp; AI tools for real businesses and schools.
          </p>
          <p className="mt-3 flex items-center gap-2 text-[13px] font-semibold" style={{ color: LIME }}>
            Learn <span className="text-white/40">•</span> Build <span className="text-white/40">•</span> Innovate
          </p>
          <p className="mt-6 text-[13px] text-white/45">
            © 2026 YS Labs. All rights reserved.
            <span className="mx-2 text-white/25">|</span>
            Indore, India
          </p>
        </div>
        <nav aria-label="Services">
          <h3 className={col}>Services</h3>
          <ul className="mt-4 space-y-2.5">
            {ALL_SERVICES.map((sv) => (
              <li key={sv.title}><a className={link} href="/services">{sv.title}</a></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Explore">
          <h3 className={col}>Explore</h3>
          <ul className="mt-4 space-y-2.5">
            {NAV.map(([label, href]) => <li key={label}><a className={link} href={href}>{label}</a></li>)}
          </ul>
        </nav>
        <nav aria-label="Live products">
          <h3 className={col}>Live Products</h3>
          <ul className="mt-4 space-y-2.5">
            <li><a className={link} href="/store">YS Store</a></li>
            <li><a className={link} href="/staffmanager/">Staff Manager</a></li>
            <li><a className={link} href="/MathMitra">MathMitra</a></li>
            <li><a className={link} href="/lifegame">Life Game</a></li>
          </ul>
        </nav>
        <div>
          <h3 className={col}>Contact</h3>
          <ul className="mt-4 space-y-2.5">
            <li><a className={link} href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a className={link} href={PHONE_TEL}>{PHONE_DISPLAY}</a></li>
            <li className="text-[14px] leading-relaxed text-white/70">Indore, Madhya Pradesh, India</li>
          </ul>
        </div>
      </div>
      {/* Giant wordmark, merged into the footer */}
      <div aria-hidden className="relative select-none px-2">
        <p
          className="bg-clip-text text-center font-extrabold leading-[0.82] tracking-[-0.04em] text-transparent"
          style={{
            fontSize: "clamp(72px, 15.5vw, 230px)",
            backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.32) 0%, ${LIME}88 55%, rgba(11,12,10,0) 98%)`,
            marginBottom: "-0.10em",
          }}
        >
          YS LABS
        </p>
      </div>
    </footer>
  );
}

/* Kavya web chat — desktop side panel, mobile full-screen; WhatsApp redirect alag button */
const KAVYA_API = "https://whatsapp-bot-platform-production.up.railway.app/api/chat";
const KAVYA_STORAGE_KEY = "yslabs-kavya-chat-v1";
type ChatMsg = { role: "user" | "assistant"; text: string };
const KAVYA_GREETING: ChatMsg = {
  role: "assistant",
  text: "Hello! I'm Kavya, the AI assistant at YS Labs. How can I help you today?",
};

/* Kavya avatar — animated white robot, cyan glowing face (reference image jaisa).
   Head frame bharta hai, bow collar se juda hai — latka hua nahi lagta.
   Halki natural float, blink, glow; hover (excited) par wave tilt.
   plain = bina online dot (cards ke liye). Har jagah yahi icon use hota hai. */
function KavyaAvatar({ size = 40, excited = false, plain = false }: { size?: number; excited?: boolean; plain?: boolean }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <span className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 96 96" width={size} height={size} aria-hidden className="overflow-visible"
        style={{ filter: "drop-shadow(0 4px 10px rgba(8,145,178,.28))" }}>
        <defs>
          <radialGradient id={`kavya-shell-${uid}`} cx="0.34" cy="0.2" r="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.55" stopColor="#f4f7fa" />
            <stop offset="0.85" stopColor="#dbe3ec" />
            <stop offset="1" stopColor="#b9c6d4" />
          </radialGradient>
          <linearGradient id={`kavya-face-${uid}`} x1="24" y1="20" x2="72" y2="66" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#4b5563" />
            <stop offset="0.45" stopColor="#23272e" />
            <stop offset="1" stopColor="#101216" />
          </linearGradient>
          <radialGradient id={`kavya-eye-${uid}`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#ecfeff" />
            <stop offset="0.45" stopColor="#67e8f9" />
            <stop offset="1" stopColor="#06b6d4" />
          </radialGradient>
        </defs>

        <g className={excited ? "kavya-bot kavya-bot-excited" : "kavya-bot"}>
          {/* neck + collar — bow tie isi se juda hai, latka hua nahi lagta */}
          <rect x="39" y="70" width="18" height="11" rx="3" fill="#64748b" />
          <ellipse cx="48" cy="80" rx="17" ry="5.5" fill="#475569" />
          <ellipse cx="48" cy="78.6" rx="17" ry="5" fill="#94a3b8" />

          {/* ear pods */}
          <rect x="4" y="33" width="11" height="27" rx="5.5" fill={`url(#kavya-shell-${uid})`} stroke="#c3cedb" />
          <rect x="81" y="33" width="11" height="27" rx="5.5" fill={`url(#kavya-shell-${uid})`} stroke="#c3cedb" />
          <rect x="7.2" y="37" width="2.6" height="19" rx="1.3" fill="#22d3ee" className="kavya-glow" />
          <rect x="86.2" y="37" width="2.6" height="19" rx="1.3" fill="#22d3ee" className="kavya-glow" />

          {/* white helmet head — frame ko bharta hai, center me baitha hai */}
          <ellipse cx="48" cy="43" rx="39" ry="35" fill={`url(#kavya-shell-${uid})`} stroke="#c3cedb" strokeWidth="1.2" />
          <ellipse cx="33" cy="20" rx="17" ry="8" fill="#ffffff" opacity="0.85" transform="rotate(-18 33 20)" />
          {/* top cap */}
          <rect x="37" y="4" width="22" height="13" rx="4" fill="#ffffff" stroke="#cbd5e1" />
          <ellipse cx="48" cy="10.5" rx="4.2" ry="2.6" fill="#cbd5e1" className="kavya-glow" />
          {/* shell seam lines */}
          <path d="M16 24 Q12 43 17 62" fill="none" stroke="#c3cedb" strokeWidth="1.1" />
          <path d="M80 24 Q84 43 79 62" fill="none" stroke="#c3cedb" strokeWidth="1.1" />

          {/* dark face screen, cyan rim */}
          <rect x="18" y="21" width="60" height="44" rx="19" fill={`url(#kavya-face-${uid})`} stroke="#22d3ee" strokeWidth="1.8" className="kavya-face-rim" />
          <ellipse cx="37" cy="29" rx="16" ry="5.5" fill="#ffffff" opacity="0.14" transform="rotate(-8 37 29)" />

          {/* glowing face features */}
          <g className="kavya-glow" style={{ filter: "drop-shadow(0 0 4px rgba(34,211,238,.95))" }}>
            <g className="kavya-brows" stroke="#4de8f7" strokeWidth="3" strokeLinecap="round" fill="none">
              <path d="M28.5 35.5 Q35 30.5 41.5 35" />
              <path d="M54.5 35 Q61 30.5 67.5 35.5" />
            </g>
            <circle cx="35" cy="44.5" r="5.8" fill={`url(#kavya-eye-${uid})`} className="kavya-eye" />
            <circle cx="61" cy="44.5" r="5.8" fill={`url(#kavya-eye-${uid})`} className="kavya-eye" />
            <path d="M35.5 55 Q48 66 60.5 55 Q48 61 35.5 55Z" fill="#4de8f7" className="kavya-smile" />
          </g>

          {/* headset mic — chhota, chin ke paas */}
          <g className="kavya-mic">
            <path d="M86 55 Q84 69 69 71.5" fill="none" stroke="#1f2937" strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="63.5" cy="71.5" rx="6.8" ry="4.2" fill="#111827" transform="rotate(-8 63.5 71.5)" />
            <ellipse cx="61" cy="70" rx="2.4" ry="1.3" fill="#4b5563" opacity="0.8" transform="rotate(-8 61 70)" />
          </g>

          {/* bow tie — collar par baitha hai */}
          <g className="kavya-bow">
            <path d="M48 83 L36.5 77.8 Q34.2 83 36.5 88.2 Z" fill="#3d4e6b" />
            <path d="M48 83 L59.5 77.8 Q61.8 83 59.5 88.2 Z" fill="#46597a" />
            <rect x="44.8" y="79.8" width="6.4" height="6.4" rx="1.8" fill="#2e3c55" />
          </g>
        </g>
      </svg>
      {!plain && (
        <span className="absolute block rounded-full bg-[#30d158] ring-2 ring-white"
          style={{ width: Math.max(8, size * 0.18), height: Math.max(8, size * 0.18), right: size * 0.03, bottom: size * 0.15 }} aria-hidden />
      )}
    </span>
  );
}

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<ChatMsg[]>([KAVYA_GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [showQuick, setShowQuick] = useState(false);
  const [fabHover, setFabHover] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* Chat history localStorage se load */
  useEffect(() => {
    try {
      const saved = localStorage.getItem(KAVYA_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMsg[];
        if (Array.isArray(parsed) && parsed.length > 0) setMsgs(parsed.slice(-100));
      }
    } catch { /* ignore */ }
  }, []);

  /* Har change par history save */
  useEffect(() => {
    try { localStorage.setItem(KAVYA_STORAGE_KEY, JSON.stringify(msgs.slice(-100))); } catch { /* ignore */ }
  }, [msgs]);

  /* Naya message / panel open par neeche scroll + input focus */
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    if (open) inputRef.current?.focus();
  }, [msgs, busy, open]);

  /* Desktop par panel layout ka hissa hai — body ko utni jagah chhodni padti hai,
     taki website aur bot ke beech saaf divider rahe, panel website par hover na kare */
  useEffect(() => {
    const apply = () => {
      if (!open) { document.body.style.paddingRight = ""; return; }
      const w = window.innerWidth;
      document.body.style.transition = "padding-right .38s cubic-bezier(.32,.72,.24,1)";
      document.body.style.paddingRight = w >= 1024 ? "400px" : w >= 768 ? "360px" : "";
    };
    apply();
    window.addEventListener("resize", apply);
    return () => { window.removeEventListener("resize", apply); document.body.style.paddingRight = ""; };
  }, [open]);

  /* Escape se band */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function clearChat() {
    setMsgs([KAVYA_GREETING]);
    try { localStorage.removeItem(KAVYA_STORAGE_KEY); } catch { /* ignore */ }
  }

  async function send(preset?: string) {
    const text = (preset ?? input).trim();
    if (!text || busy) return;
    setShowQuick(false);
    const history = msgs.slice(1).slice(-20);
    setMsgs((m) => [...m, { role: "user", text }]);
    setInput("");
    setBusy(true);
    try {
      const r = await fetch(KAVYA_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history }),
      });
      const d = await r.json();
      setMsgs((m) => [...m, { role: "assistant", text: d.reply || "Sorry, please try again or chat on WhatsApp." }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", text: "I could not connect right now. Please chat with me on WhatsApp instead." }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {/* Kavya panel — desktop par layout ka apna hissa (divider ke saath), mobile par full-screen.
          Chat UI iPhone/iMessage style: safed, frosted header, neele bubbles — lime theme nahi */}
      <aside aria-label="Chat with Kavya" aria-hidden={!open}
        className={`fixed inset-0 z-[60] flex flex-col bg-white transition-transform duration-[380ms] ease-[cubic-bezier(.32,.72,.24,1)] md:inset-y-0 md:left-auto md:right-0 md:w-[360px] md:border-l md:border-neutral-200 lg:w-[400px] ${open ? "translate-x-0" : "pointer-events-none translate-x-full"}`}
        style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', Arial, sans-serif", boxShadow: "-16px 0 40px rgba(15,23,42,.07)" }}>
        {/* iMessage-style frosted header */}
        <div className="relative border-b border-neutral-200/80 bg-white/80 px-3 pb-2.5 pt-3 backdrop-blur-xl">
          <button onClick={() => setOpen(false)} aria-label="Back"
            className="absolute left-2 top-3 flex items-center gap-0.5 rounded-full py-1 pl-1 pr-2 text-[15px] text-[#007aff] transition active:opacity-50 md:hidden">
            <ArrowLeft size={22} strokeWidth={2.4} />
          </button>
          <button onClick={clearChat} aria-label="Clear chat history" title="Clear chat"
            className="absolute left-3 top-3.5 hidden h-8 w-8 items-center justify-center rounded-full bg-[#e9e9eb] text-neutral-500 transition hover:text-neutral-800 md:flex">
            <Trash2 size={15} />
          </button>
          <div className="flex flex-col items-center">
            <span className="flex h-[60px] w-[60px] items-center justify-center rounded-full" style={{ background: INK }}><KavyaAvatar size={56} /></span>
            <p className="mt-1 text-[13px] font-semibold leading-tight text-neutral-900">Kavya</p>
            <p className="text-[11px] leading-tight text-neutral-400">YS Labs AI Assistant · <span className="text-[#30d158]">Online</span></p>
          </div>
          <button onClick={clearChat} aria-label="Clear chat history" title="Clear chat"
            className="absolute right-12 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#e9e9eb] text-neutral-500 transition active:opacity-60 md:hidden">
            <Trash2 size={15} />
          </button>
          <button onClick={() => setOpen(false)} aria-label="Close chat"
            className="absolute right-3 top-3.5 hidden h-8 w-8 items-center justify-center rounded-full bg-[#e9e9eb] text-neutral-500 transition hover:text-neutral-900 md:flex">
            <X size={16} strokeWidth={2.6} />
          </button>
        </div>

        {/* Messages — iMessage bubbles */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto bg-white px-4 py-4">
          <p className="mb-4 text-center text-[11px] font-medium text-neutral-400">Today</p>
          <div className="flex flex-col">
            {msgs.map((m, i) => {
              const prev = msgs[i - 1];
              const next = msgs[i + 1];
              const groupStart = !prev || prev.role !== m.role;
              const groupEnd = !next || next.role !== m.role;
              const user = m.role === "user";
              return (
                <div key={i} className={`flex items-end gap-1.5 ${user ? "justify-end" : "justify-start"} ${groupStart ? "mt-3 first:mt-0" : "mt-[3px]"}`}>
                  {!user && (groupEnd ? <KavyaAvatar size={26} plain /> : <span className="w-[26px] shrink-0" aria-hidden />)}
                  <p className={`max-w-[78%] whitespace-pre-wrap px-3.5 py-2 text-[15px] leading-snug ${
                    user
                      ? `bg-[#007aff] text-white ${groupEnd ? "rounded-[20px] rounded-br-[5px]" : "rounded-[20px]"}`
                      : `bg-[#e9e9eb] text-neutral-900 ${groupEnd ? "rounded-[20px] rounded-bl-[5px]" : "rounded-[20px]"}`
                  }`}>{m.text}</p>
                </div>
              );
            })}
            {busy && (
              <div className="mt-3 flex items-end gap-1.5 justify-start">
                <KavyaAvatar size={26} plain />
                <p className="flex items-center gap-1 rounded-[20px] rounded-bl-[5px] bg-[#e9e9eb] px-3.5 py-3" aria-label="Kavya is typing">
                  <span className="h-[7px] w-[7px] animate-bounce rounded-full bg-neutral-500 [animation-delay:0ms]" />
                  <span className="h-[7px] w-[7px] animate-bounce rounded-full bg-neutral-500 [animation-delay:150ms]" />
                  <span className="h-[7px] w-[7px] animate-bounce rounded-full bg-neutral-500 [animation-delay:300ms]" />
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Quick questions */}
        {showQuick && (
          <div className="flex flex-wrap gap-2 border-t border-neutral-100 bg-white px-3 pt-3">
            {["What services do you offer?", "I want a website for my business", "How can I start a project?"].map((q) => (
              <button key={q} onClick={() => send(q)}
                className="rounded-full border border-[#007aff]/40 px-3 py-1.5 text-[13px] font-medium text-[#007aff] transition hover:bg-[#007aff] hover:text-white active:scale-95">
                {q}
              </button>
            ))}
          </div>
        )}

        {/* iMessage-style input bar */}
        <div className="bg-white/85 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-xl">
          <div className="flex items-end gap-2">
            <button onClick={() => setShowQuick((v) => !v)} aria-label="Quick questions" title="Quick questions"
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e9e9eb] text-neutral-500 transition hover:text-neutral-800 ${showQuick ? "rotate-45" : ""}`}>
              <Plus size={19} strokeWidth={2.4} />
            </button>
            <div className="relative min-w-0 flex-1">
              <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") send(); }}
                placeholder="Message Kavya" aria-label="Message Kavya"
                className="w-full rounded-full border border-neutral-300 bg-white py-[9px] pl-4 pr-11 text-[15px] text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-[#007aff]/60" />
              <button onClick={() => send()} disabled={busy || !input.trim()} aria-label="Send message"
                className={`absolute right-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#007aff] text-white transition-all duration-200 ${input.trim() && !busy ? "scale-100 opacity-100" : "pointer-events-none scale-50 opacity-0"}`}>
                <ArrowUp size={17} strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Floating buttons — panel khulne par divider ke left shift ho jate hain */}
      <div className={`fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 transition-all duration-[380ms] ease-[cubic-bezier(.32,.72,.24,1)] sm:bottom-6 sm:right-6 ${open ? "max-md:hidden md:right-[380px] lg:right-[420px]" : ""}`}>
        {/* Kavya — animated hovering robot button, hover par wave + naam */}
        <button onClick={() => setOpen(true)} aria-label="Chat with Kavya" title="Chat with Kavya"
          onMouseEnter={() => setFabHover(true)} onMouseLeave={() => setFabHover(false)}
          className={`relative flex items-center transition-all duration-300 ${fabHover ? "gap-2" : "gap-0"} ${open ? "pointer-events-none scale-75 opacity-0" : "opacity-100"}`}>
          <span className={`overflow-hidden whitespace-nowrap rounded-full bg-white text-[14px] font-semibold text-neutral-900 shadow-lg ring-1 ring-black/5 transition-all duration-300 ${fabHover ? "max-w-[170px] px-4 py-2 opacity-100" : "max-w-0 px-0 py-2 opacity-0"}`}>
            Chat with Kavya
          </span>
          <KavyaAvatar size={72} excited={fabHover} />
        </button>
        {/* WhatsApp — alag button, seedha WhatsApp bot par redirect */}
        <a href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hi Kavya, I want to know about YS Labs services.")}`}
          target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp"
          className="group flex items-center gap-0 rounded-full p-3.5 text-white shadow-xl transition-all duration-300 hover:gap-2.5 hover:pr-5"
          style={{ background: "#25d366" }}>
          <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-[14px] font-bold opacity-0 transition-all duration-300 group-hover:max-w-[120px] group-hover:opacity-100">
            WhatsApp
          </span>
        </a>
      </div>
    </>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="theme-studio min-h-screen overflow-x-clip font-sans antialiased">
      <Header />
      {children}
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default function StudioHome() {
  return (
    <div className="theme-studio min-h-screen overflow-x-clip font-sans antialiased">
      <Header />
      <Hero />
      <Services preview />
      <Work preview />
      <Insights preview />
      <section className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 [&>*]:min-w-0 lg:grid-cols-2 lg:px-10">
        <ContactForm />
        <Why />
      </section>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
