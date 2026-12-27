"use client";

import { useState } from "react";
import {
  ArrowRight, ArrowUp, ArrowUpRight, BarChart3, Bot, Check, ChevronDown,
  Database, Globe, Layers, LayoutGrid, Mail, Menu, MessageCircle, PenTool,
  Play, Search, ShieldCheck, Smartphone, Sparkles, Users, X, Zap,
} from "lucide-react";
import { EMAIL, WHATSAPP_URL } from "@/lib/data";

const LIME = "#c8f31d";
const INK = "#0b0c0a";
const CREAM = "#f6f6f0";

function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2 shrink-0" aria-label="YSLABS home">
      <span className="text-[34px] leading-none font-extrabold tracking-[-0.08em]" style={{ color: dark ? "#fff" : INK }}>
        Y<span style={{ color: LIME }}>L</span>
      </span>
      <span className="text-[22px] leading-none font-extrabold tracking-[-0.03em]" style={{ color: dark ? "#fff" : INK }}>
        YSLABS<span style={{ color: LIME }}>.</span>
      </span>
    </a>
  );
}

const NAV = [
  ["Home", "#top"], ["Services", "#services"], ["Work", "#work"],
  ["Studio", "#studio"], ["Insights", "#work"], ["Careers", "#contact"], ["Contact", "#contact"],
] as const;

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-black/10" style={{ background: "rgba(246,246,240,.92)", backdropFilter: "blur(12px)" }}>
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-4 px-5 lg:px-10">
        <Logo />
        <nav className="hidden items-center gap-1 text-[14px] font-medium lg:flex" aria-label="Main">
          {NAV.map(([label, href], i) => (
            <a key={label} href={href}
              className="relative flex items-center gap-1 rounded-full px-3.5 py-2 transition hover:bg-black/5"
              style={i === 0 ? { background: "#eef7c8" } : undefined}>
              {label}
              {label === "Services" && <ChevronDown size={14} />}
              {label === "Careers" && <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full" style={{ background: LIME }} />}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#work" aria-label="Search work" className="hidden h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 sm:flex"><Search size={19} /></a>
          <a href="#services" aria-label="All services" className="hidden h-10 w-10 items-center justify-center rounded-full hover:bg-black/5 sm:flex"><LayoutGrid size={19} /></a>
          <a href="#contact" className="hidden items-center gap-3 rounded-full py-2 pl-5 pr-2 text-[14px] font-semibold text-white sm:flex" style={{ background: INK }}>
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
          <a href="#contact" onClick={() => setOpen(false)} className="mt-2 flex items-center justify-center gap-2 rounded-full py-3.5 font-semibold text-white" style={{ background: INK }}>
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
      <div className="pointer-events-none absolute -right-40 top-24 hidden h-[560px] w-[560px] rounded-full sm:block" style={{ background: "#e3f49b" }} />
      <div className="relative mx-auto grid max-w-[1440px] gap-12 [&>*]:min-w-0 px-5 pb-14 pt-10 lg:grid-cols-[1.05fr_1fr] lg:px-10 lg:pb-16 lg:pt-14">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/60 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.14em]">
            <span className="h-2 w-2 rounded-full" style={{ background: LIME }} />
            DIGITAL PRODUCT STUDIO — INDORE, INDIA
          </span>
          <h1 className="mt-6 text-[clamp(33px,9.8vw,54px)] font-extrabold leading-[0.98] tracking-[-0.035em] lg:text-[52px] xl:text-[68px] 2xl:text-[76px]">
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
            <a href="#work" className="flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold" style={{ background: LIME }}>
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
                    style={{ borderColor: CREAM, background: i % 2 ? INK : LIME, color: i % 2 ? LIME : INK }}>{x}</span>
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
            <span className="flex h-9 w-9 items-center justify-center rounded-full" style={{ background: "#eef7c8" }}><Sparkles size={17} /></span>
            <div className="mt-2.5 text-[14px] font-bold">Product Launched</div>
            <div className="text-[12px] text-black/55">Staff Manager — attendance &amp; salary</div>
            <div className="mt-3 flex h-9 items-end gap-1">
              {[30, 45, 38, 60, 52, 78, 95].map((h, i) => (
                <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: LIME }} />
              ))}
            </div>
          </div>
          <div className="absolute right-2 top-52 flex items-center gap-2 rounded-full px-4 py-2.5 sm:top-14 text-[12px] font-extrabold tracking-wide shadow-lg" style={{ background: LIME }}>
            <Sparkles size={15} /> UI/UX • WEB • MOBILE • AI
          </div>
          <div className="absolute bottom-0 left-0 w-[240px] rounded-2xl p-4 shadow-xl sm:left-2" style={{ background: INK }}>
            <svg viewBox="0 0 200 56" className="w-full" aria-hidden>
              <polyline points="0,48 30,40 55,44 85,28 115,34 145,16 175,20 200,4" fill="none" stroke={LIME} strokeWidth="2.5" />
            </svg>
            <div className="mt-2 flex items-center justify-between text-white">
              <span className="text-[13px] font-semibold">5+ Live Products</span>
              <ArrowUpRight size={16} style={{ color: LIME }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: INK }}>
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-10 gap-y-3 px-5 py-5 text-white lg:px-10">
          <span className="text-[15px]"><b className="text-[20px]" style={{ color: LIME }}>5+</b> Live Products Shipped</span>
          <span className="hidden h-6 w-px bg-white/25 md:block" />
          <span className="text-[15px]"><b className="text-[20px]">ERP • CRM • AI</b> WhatsApp Tools</span>
          <span className="text-[15px]"><b className="text-[20px]">Web + Mobile</b> Apps</span>
          <span className="flex items-center gap-2 text-[15px]"><Globe size={18} style={{ color: LIME }} /><b className="text-[20px]">Indore</b> India</span>
          <a href="#contact" className="ml-auto flex items-center gap-3 text-[14px] font-medium">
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

function Services() {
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
          <a href="#contact" className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold text-white" style={{ background: INK }}>
            View All Services <ArrowRight size={16} />
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICE_CARDS.map((s) => (
            <a key={s.title} href="#contact"
              className="group relative flex min-h-[270px] flex-col rounded-[22px] border border-black/10 p-6 transition hover:-translate-y-1 hover:shadow-xl"
              style={{ background: s.lime ? LIME : "#fff" }}>
              <span className="flex h-12 w-12 items-center justify-center rounded-full" style={{ background: s.lime ? "rgba(0,0,0,.08)" : "#eef7c8" }}>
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
    </section>
  );
}

type WorkCard = { name: string; cat: string; metric: string; metricLabel: string; href: string; kind: "web" | "mobile" | "ai"; visual: "dark" | "lime" | "store" };
const WORK_CARDS: WorkCard[] = [
  { name: "Staff Manager — Attendance & Salary", cat: "Web App / Business Tool", metric: "Live", metricLabel: "v3.1.1 · PIN lock", href: "/staffmanager/", kind: "web", visual: "dark" },
  { name: "MathMitra — Formula Library", cat: "Education / Learning App", metric: "v1.2.4", metricLabel: "Free for students", href: "/MathMitra", kind: "mobile", visual: "lime" },
  { name: "YS Store — Every App, One Place", cat: "App Store / Web", metric: "Open", metricLabel: "All YS Labs apps", href: "/store", kind: "web", visual: "store" },
  { name: "Life Game — Habit Game", cat: "Mobile / Simulation", metric: "v2.11.7", metricLabel: "XP · Streaks · Levels", href: "/lifegame", kind: "mobile", visual: "dark" },
  { name: "RescueSync AI — Disaster Response", cat: "AI / Hackathon Demo", metric: "Demo", metricLabel: "Nexathon PS-11", href: "https://rescuesync-ai-matrix.vercel.app", kind: "ai", visual: "lime" },
];

function WorkVisual({ kind }: { kind: WorkCard["visual"] }) {
  if (kind === "lime") {
    return (
      <div className="flex h-full items-end justify-center gap-4 pt-6" style={{ background: `linear-gradient(160deg, ${LIME}, #a8d90f)` }}>
        {[0, 1].map((i) => (
          <div key={i} className="w-[38%] rounded-t-[22px] border-[5px] border-black bg-white p-3 pb-0 shadow-xl" style={{ transform: `rotate(${i ? 3 : -3}deg) translateY(14px)` }}>
            <div className="text-[11px] font-bold">{i ? "Formulas" : "Today"}</div>
            <div className="mt-2 space-y-1.5">
              {[80, 60, 90, 50].map((w, j) => <div key={j} className="h-2 rounded-full" style={{ width: `${w}%`, background: j === 0 ? LIME : "#e5e5dc" }} />)}
            </div>
            <div className="mx-auto my-3 flex h-14 w-14 items-center justify-center rounded-full text-[12px] font-extrabold" style={{ background: `conic-gradient(${INK} 0 70%, #e5e5dc 70% 100%)`, color: "#fff" }}>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black">AI</span>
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

function Work() {
  const [filter, setFilter] = useState<"all" | WorkCard["kind"]>("all");
  const shown = WORK_CARDS.filter((w) => filter === "all" || w.kind === filter).slice(0, 3);
  const filters: [typeof filter, string][] = [["all", "All"], ["web", "Web"], ["mobile", "Mobile"], ["ai", "AI"]];
  return (
    <section id="work" className="border-y border-black/10" style={{ background: "#efefe7" }}>
      <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] text-black/60">
              <span className="h-px w-5" style={{ background: LIME }} /> SELECTED WORK
            </p>
            <h2 className="mt-4 text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em]">Recent work,<br />real impact.</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a href="/store" className="flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-bold text-white" style={{ background: INK }}>
              View All Projects <ArrowUpRight size={16} />
            </a>
            {filters.map(([key, label]) => (
              <button key={key} onClick={() => setFilter(key)}
                className="rounded-full border border-black/15 px-4 py-2.5 text-[14px] font-semibold transition"
                style={filter === key ? { background: INK, color: "#fff" } : { background: "#fff" }}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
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

function CtaWhy() {
  const [email, setEmail] = useState("");
  const [idea, setIdea] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hi YS Labs, I want to build a product.${idea ? ` Idea: ${idea}` : ""}${email ? ` My email: ${email}` : ""}`;
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(msg)}`, "_blank");
  };
  const why = [
    { icon: Zap, title: "Fast & Practical", desc: "Smallest useful version first, then we improve it with you." },
    { icon: ShieldCheck, title: "Quality First", desc: "Tested on real phones and real workflows before launch." },
    { icon: Users, title: "Direct Support", desc: "You talk to the person who built it, not a sales desk." },
    { icon: BarChart3, title: "Built for Your Workflow", desc: "Not a template — shaped around how your work actually runs." },
  ];
  return (
    <section id="studio" className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 lg:grid-cols-2 lg:px-10">
      <div id="contact" className="relative overflow-hidden rounded-[26px] p-8 text-white sm:p-10" style={{ background: INK }}>
        <span aria-hidden className="pointer-events-none absolute -right-4 bottom-0 select-none text-[190px] font-extrabold leading-none tracking-[-0.08em] text-transparent"
          style={{ WebkitTextStroke: "1.5px rgba(200,243,29,.35)" }}>YL</span>
        <div aria-hidden className="pointer-events-none absolute bottom-8 left-[46%] grid grid-cols-6 gap-2">
          {Array.from({ length: 30 }).map((_, i) => <span key={i} className="h-1.5 w-1.5 rounded-full" style={{ background: LIME, opacity: 0.25 + (i % 5) * 0.15 }} />)}
        </div>
        <h2 className="relative text-[34px] font-extrabold leading-tight tracking-[-0.02em]">
          Let&rsquo;s turn your idea into a <span style={{ color: LIME }}>product.</span>
        </h2>
        <p className="relative mt-3 text-[15px] leading-relaxed text-white/65">
          Tell us what you want to build.<br />We reply on WhatsApp.
        </p>
        <form onSubmit={submit} className="relative mt-7 flex max-w-[480px] flex-col gap-2.5 sm:flex-row sm:items-center sm:rounded-full sm:border sm:border-white/25 sm:p-1.5">
          <input value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="What do you want to build?"
            className="w-full min-w-0 rounded-full border border-white/25 bg-transparent px-5 py-3 text-[15px] text-white placeholder:text-white/45 outline-none sm:border-0 sm:py-2" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Your email"
            className="hidden" aria-hidden tabIndex={-1} />
          <button type="submit" className="flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 text-[15px] font-bold text-black" style={{ background: LIME }}>
            Get Started <ArrowRight size={17} />
          </button>
        </form>
        <div className="relative mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-white/70">
          {["Free consultation", "Direct WhatsApp support", "No commitment"].map((x) => (
            <span key={x} className="flex items-center gap-1.5"><Check size={15} style={{ color: LIME }} />{x}</span>
          ))}
        </div>
      </div>

      <div>
        <p className="flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] text-black/60">
          <span className="h-px w-5" style={{ background: LIME }} /> WHY CHOOSE US
        </p>
        <h2 className="mt-4 text-[34px] font-extrabold tracking-[-0.02em]">A lab, not just an agency.</h2>
        <div className="mt-8 grid gap-x-8 gap-y-8 sm:grid-cols-2">
          {why.map((w) => (
            <div key={w.title} className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl" style={{ background: LIME }}><w.icon size={22} /></span>
              <div>
                <h3 className="text-[16px] font-extrabold">{w.title}</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-black/60">{w.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold" style={{ background: LIME }}>
            <MessageCircle size={17} /> Chat on WhatsApp
          </a>
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 rounded-full border border-black/20 bg-white px-5 py-3 text-[14px] font-bold">
            <Mail size={17} /> {EMAIL}
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const [email, setEmail] = useState("");
  const cols: [string, [string, string][]][] = [
    ["Company", [["About Us", "#studio"], ["Work", "#work"], ["Services", "#services"], ["Contact", "#contact"]]],
    ["Services", [["Web Development", "#services"], ["ERP & CRM", "#services"], ["Custom Apps", "#services"], ["AI Solutions", "#services"], ["WhatsApp Bots", "#services"]]],
    ["Live Products", [["YS Store", "/store"], ["Staff Manager", "/staffmanager/"], ["MathMitra", "/MathMitra"], ["Life Game", "/lifegame"], ["RescueSync AI", "https://rescuesync-ai-matrix.vercel.app"]]],
  ];
  return (
    <footer className="border-t border-black/10">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.5fr] lg:px-10">
        <div>
          <Logo />
          <p className="mt-4 max-w-[240px] text-[14px] leading-relaxed text-black/60">
            Building digital products that move people forward.
          </p>
          <div className="mt-5 flex gap-2">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white hover:bg-black hover:text-white"><MessageCircle size={17} /></a>
            <a href={`mailto:${EMAIL}`} aria-label="Email" className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white hover:bg-black hover:text-white"><Mail size={17} /></a>
            <a href="/store" aria-label="YS Store" className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white hover:bg-black hover:text-white"><LayoutGrid size={17} /></a>
            <a href="#work" aria-label="Work" className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-white hover:bg-black hover:text-white"><PenTool size={17} /></a>
          </div>
        </div>
        {cols.map(([title, links]) => (
          <div key={title}>
            <h3 className="text-[14px] font-extrabold">{title}</h3>
            <ul className="mt-4 space-y-2.5">
              {links.map(([label, href]) => (
                <li key={label}><a href={href} className="text-[14px] text-black/60 hover:text-black">{label}</a></li>
              ))}
            </ul>
          </div>
        ))}
        <div className="rounded-[20px] border border-black/10 bg-white p-6">
          <h3 className="text-[17px] font-extrabold">Stay in the loop.</h3>
          <p className="mt-1.5 text-[14px] text-black/60">Get product updates from YS Labs.</p>
          <form className="mt-4 flex items-center gap-2" onSubmit={(e) => {
            e.preventDefault();
            window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(`Hi YS Labs, keep me updated.${email ? ` My email: ${email}` : ""}`)}`, "_blank");
          }}>
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Your email"
              className="w-full min-w-0 rounded-full border border-black/15 px-4 py-3 text-[14px] outline-none focus:border-black/40" />
            <button aria-label="Subscribe" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full" style={{ background: LIME }}>
              <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-black/10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-5 text-[13px] text-black/55 lg:px-10">
          <span>© 2026 YSLABS. All rights reserved.</span>
          <span className="flex items-center gap-1.5">Made with <span style={{ color: "#84b800" }}>●</span> in the Lab · Indore, India</span>
          <a href="#top" className="flex items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 font-semibold text-black shadow-sm">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function StudioHome() {
  return (
    <div style={{ background: CREAM, color: INK }} className="min-h-screen overflow-x-clip font-sans antialiased">
      <Header />
      <Hero />
      <Services />
      <Work />
      <CtaWhy />
      <Footer />
    </div>
  );
}
