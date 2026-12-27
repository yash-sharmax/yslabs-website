"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BarChart3, Bot, Check,
  Database, Globe, Layers, Mail, Menu, SendHorizonal,
  Play, ShieldCheck, Smartphone, Sparkles, Trash2, Users, X, Zap,
} from "lucide-react";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, SERVICES as ALL_SERVICES, WHATSAPP_URL } from "@/lib/data";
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
  { icon: Bot, title: "AI & WhatsApp Solutions", desc: "AI chatbots on your WhatsApp number that answer customers and capture leads 24×7.", tags: ["AI Chatbots", "WhatsApp", "Automation"] },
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
              <span className={`flex h-12 w-12 items-center justify-center rounded-full ${s.lime ? "" : "studio-soft"}`} style={s.lime ? { background: "rgba(0,0,0,.08)" } : undefined}>
                <s.icon size={22} />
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
  const [idea, setIdea] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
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
          subject: "New enquiry — YS Labs website",
          from_name: "YS Labs Website",
          name, email, message: idea,
        }),
      });
      const data = await res.json().catch(() => ({}));
      setStatus(res.ok && data.success ? "success" : "error");
    } catch { setStatus("error"); }
  };
  const input = "w-full rounded-xl border border-black/15 bg-transparent px-4 py-3 text-[15px] outline-none transition placeholder:text-black/40 focus:border-[#8fce00] focus:ring-2 focus:ring-[#8fce00]/25";
  const label = "mb-1.5 block text-[13px] font-semibold";
  return (
    <div className="studio-card rounded-[26px] border border-black/10 p-8 shadow-sm sm:p-10">
      <p className="flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] text-black/60">
        <span className="h-px w-5" style={{ background: LIME }} /> CONTACT
      </p>
      <h2 className="mt-4 text-[32px] font-extrabold leading-tight tracking-[-0.02em]">
        Let&rsquo;s turn your idea into a product.
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-black/60">
        Tell us what you want to build. Your message comes straight to our email.
      </p>
      {status === "success" ? (
        <p className="mt-7 flex items-center gap-2 rounded-xl border border-black/10 px-5 py-4 text-[15px] font-semibold">
          <Check size={18} style={{ color: LIME }} /> Message sent. We will reply on your email.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-7 flex flex-col gap-4">
          <div>
            <label htmlFor="cf-name" className={label}>Your name</label>
            <input id="cf-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rahul Sharma" className={input} />
          </div>
          <div>
            <label htmlFor="cf-email" className={label}>Your email</label>
            <input id="cf-email" required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={input} />
          </div>
          <div>
            <label htmlFor="cf-msg" className={label}>What do you want to build?</label>
            <textarea id="cf-msg" required value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="A website, an app, an ERP system..." rows={4} className={input} />
          </div>
          <button type="submit" disabled={status === "sending"}
            className="keep-dark-text flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold disabled:opacity-60" style={{ background: LIME }}>
            {status === "sending" ? "Sending..." : "Send Message"} <ArrowRight size={17} />
          </button>
          {status === "error" && <p className="text-[14px] text-red-600">Could not send. Please email us at {EMAIL}</p>}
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

/* Professional Kavya avatar — gradient orb with AI spark + online dot */
function KavyaAvatar({ size = 40 }: { size?: number }) {
  return (
    <span className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden>
        <defs>
          <linearGradient id="kavya-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#b8e62e" />
            <stop offset="0.55" stopColor="#8fce00" />
            <stop offset="1" stopColor="#4d7c0f" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="23" fill="url(#kavya-grad)" />
        <circle cx="24" cy="24" r="23" fill="none" stroke="rgba(255,255,255,.35)" strokeWidth="1.5" />
        {/* spark */}
        <path d="M24 10c1.2 6.8 3.4 9 10.2 10.2-6.8 1.2-9 3.4-10.2 10.2-1.2-6.8-3.4-9-10.2-10.2C20.6 19 22.8 16.8 24 10Z" fill="#0b0c0a" />
        <circle cx="35.5" cy="33.5" r="2.6" fill="#0b0c0a" opacity=".85" />
        <circle cx="13" cy="34" r="1.7" fill="#ffffff" opacity=".9" />
      </svg>
      <span className="absolute bottom-0 right-0 block rounded-full bg-[#22c55e] ring-2 ring-white"
        style={{ width: Math.max(9, size * 0.26), height: Math.max(9, size * 0.26) }} aria-hidden />
    </span>
  );
}

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<ChatMsg[]>([KAVYA_GREETING]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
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

  async function send() {
    const text = input.trim();
    if (!text || busy) return;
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
      {/* Kavya side panel (desktop) / full-screen chat (mobile) */}
      <aside aria-label="Chat with Kavya" aria-hidden={!open}
        className={`fixed inset-0 z-[60] flex flex-col bg-white shadow-2xl transition-transform duration-300 ease-out sm:inset-y-0 sm:left-auto sm:right-0 sm:w-[400px] sm:max-w-[92vw] sm:border-l sm:border-black/10 ${open ? "translate-x-0" : "pointer-events-none translate-x-full"}`}>
        <div className="flex items-center gap-3 px-4 py-3.5 text-white" style={{ background: INK }}>
          <button onClick={() => setOpen(false)} aria-label="Back"
            className="rounded-full p-1.5 transition hover:bg-white/10 sm:hidden">
            <ArrowLeft size={20} />
          </button>
          <KavyaAvatar size={42} />
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-bold leading-tight">Kavya</p>
            <p className="flex items-center gap-1.5 text-[12px] opacity-80">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#22c55e]" />
              YS Labs AI Assistant · Online
            </p>
          </div>
          <button onClick={clearChat} aria-label="Clear chat history" title="Clear chat"
            className="rounded-full p-2 transition hover:bg-white/10"><Trash2 size={17} /></button>
          <button onClick={() => setOpen(false)} aria-label="Close chat"
            className="hidden rounded-full p-1.5 transition hover:bg-white/10 sm:block"><X size={19} /></button>
        </div>

        <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-[#f6f7f2] p-4">
          {msgs.map((m, i) => (
            <div key={i} className={m.role === "user" ? "flex justify-end" : "flex items-end gap-2"}>
              {m.role === "assistant" && <KavyaAvatar size={26} />}
              <p className={`max-w-[82%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-[14px] leading-relaxed ${m.role === "user" ? "rounded-br-md text-black" : "rounded-bl-md bg-white text-neutral-800 shadow-sm ring-1 ring-black/5"}`}
                style={m.role === "user" ? { background: LIME } : undefined}>{m.text}</p>
            </div>
          ))}
          {busy && (
            <div className="flex items-end gap-2">
              <KavyaAvatar size={26} />
              <p className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white px-3.5 py-3 shadow-sm ring-1 ring-black/5" aria-label="Kavya is typing">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400 [animation-delay:0ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400 [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400 [animation-delay:300ms]" />
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-black/5 bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="flex items-center gap-2">
            <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") send(); }}
              placeholder="Message Kavya…" aria-label="Message Kavya"
              className="min-w-0 flex-1 rounded-full bg-neutral-100 px-4 py-3 text-[14px] text-neutral-900 outline-none focus:ring-2 focus:ring-[#8fce00]" />
            <button onClick={send} disabled={busy || !input.trim()} aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-black shadow transition hover:brightness-105 disabled:opacity-40" style={{ background: LIME }}>
              <SendHorizonal size={19} />
            </button>
          </div>
          <p className="mt-2 text-center text-[11px] text-neutral-400">Kavya · AI assistant by YS Labs</p>
        </div>
      </aside>

      {/* Floating buttons */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        {/* Kavya — alag button, website par hi side panel chat */}
        <button onClick={() => setOpen(true)} aria-label="Chat with Kavya" title="Chat with Kavya"
          className="group flex items-center gap-0 rounded-full bg-white p-1.5 shadow-xl ring-1 ring-black/10 transition-all duration-300 hover:gap-2.5 hover:pr-5">
          <KavyaAvatar size={44} />
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-[14px] font-bold text-neutral-900 opacity-0 transition-all duration-300 group-hover:max-w-[160px] group-hover:opacity-100">
            Chat with Kavya
          </span>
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
