"use client";

import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, BookOpen, Bot, Boxes, BrainCircuit, Building2,
  Cpu, Gamepad2, GraduationCap, Menu, MessageCircle, Moon, Play, Rocket,
  ShieldCheck, ShoppingBag, Sparkles, Sun, Users, X, Zap,
} from "lucide-react";
import { EMAIL, WHATSAPP_URL } from "@/lib/data";
import YsLogo, { YsMark } from "@/components/YsLogo";

const LIME = "#8ee000";
const LIME2 = "#c8f31d";

function Logo({ dark }: { dark: boolean }) {
  return (
    <a href="#top" aria-label="YS Labs — Learn, Build, Innovate">
      <YsLogo dark={dark} markClass="h-10 w-auto" />
    </a>
  );
}

const NAV = [["Home", "#top"], ["Projects", "#projects"], ["About", "#about"], ["Resources", "#projects"], ["Blog", "#about"], ["Contact", "#contact"]] as const;

function Orbit({ dark }: { dark: boolean }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]" aria-hidden>
      <div className="absolute inset-[6%] rounded-full" style={{ background: dark ? "radial-gradient(circle at 35% 30%, rgba(200,243,29,.28), transparent 62%)" : "radial-gradient(circle at 35% 30%, rgba(142,224,0,.35), transparent 62%)" }} />
      {[0, 1, 2].map((i) => (
        <div key={i} className="absolute left-1/2 top-1/2 rounded-[50%] border"
          style={{
            width: `${92 - i * 13}%`, height: `${52 - i * 4}%`,
            transform: `translate(-50%,-50%) rotate(${-24 + i * 17}deg)`,
            borderWidth: i === 0 ? 14 : 7,
            borderColor: i === 1 ? (dark ? "rgba(255,255,255,.75)" : "rgba(20,30,10,.55)") : LIME,
            opacity: 0.95 - i * 0.18,
            boxShadow: i === 0 ? `0 18px 50px rgba(142,224,0,.35)` : undefined,
          }} />
      ))}
      <div className="absolute left-1/2 top-1/2 flex h-[38%] w-[38%] -translate-x-1/2 -translate-y-1/2 rotate-[-8deg] items-center justify-center rounded-[26%] shadow-2xl"
        style={{ background: dark ? "linear-gradient(145deg,#1c2412,#050705)" : "linear-gradient(145deg,#263016,#0a0d06)", border: `1px solid ${LIME}66` }}>
        <YsMark className="w-[82%]" />
      </div>
      {[[8, 62, 16], [88, 22, 12], [76, 84, 20], [16, 18, 10]].map(([x, y, s], i) => (
        <span key={i} className="absolute rounded-full shadow-lg" style={{
          left: `${x}%`, top: `${y}%`, width: s, height: s,
          background: i % 2 ? `radial-gradient(circle at 32% 30%, #eaffb0, ${LIME} 65%)` : "radial-gradient(circle at 32% 30%, #fff, #9aa48f 70%)",
        }} />
      ))}
      <Sparkles className="absolute right-[6%] top-[8%]" size={26} style={{ color: LIME }} />
      <div className="absolute bottom-[2%] left-1/2 h-[7%] w-[62%] -translate-x-1/2 rounded-[50%]"
        style={{ background: dark ? "radial-gradient(ellipse, rgba(142,224,0,.45), transparent 70%)" : "radial-gradient(ellipse, rgba(90,140,0,.35), transparent 70%)" }} />
    </div>
  );
}

const PROJECTS = [
  { icon: Rocket, tag: "Robotics", name: "INDRA", desc: "Autonomous drone for disaster response — Team MATRIX, selected at SFIC 2026, DTU.", href: "#about", grad: "linear-gradient(150deg,#22351a,#0a1206 70%)" },
  { icon: BrainCircuit, tag: "AI", name: "RescueSync AI", desc: "AI disaster-response coordination — duplicate reports merged, teams assigned smartly.", href: "https://rescuesync-ai-matrix.vercel.app", grad: "linear-gradient(150deg,#10233d,#050b16 70%)" },
  { icon: ShieldCheck, tag: "Business", name: "Staff Manager", desc: "Attendance, salary & payments for small businesses, with Excel export.", href: "https://www.yslabs.xyz/staffmanager/", grad: "linear-gradient(150deg,#17301c,#06120a 70%)" },
  { icon: GraduationCap, tag: "Education", name: "MathMitra", desc: "Every maths formula in one app, free for engineering students.", href: "https://www.yslabs.xyz/MathMitra", grad: "linear-gradient(150deg,#2c3410,#101406 70%)" },
  { icon: Gamepad2, tag: "Simulation", name: "Life Game", desc: "Turn everyday habits into a game — XP, streaks and levels.", href: "https://www.yslabs.xyz/lifegame", grad: "linear-gradient(150deg,#241a38,#0d0819 70%)" },
  { icon: ShoppingBag, tag: "Store", name: "YS Store", desc: "Every YS Labs app, in one place.", href: "https://www.yslabs.xyz/store", grad: "linear-gradient(150deg,#33300f,#141204 70%)" },
];

export default function InnovateHome() {
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  const bg = dark ? "#050705" : "#f7faf2";
  const ink = dark ? "#f4f8ec" : "#0c1206";
  const muted = dark ? "rgba(244,248,236,.66)" : "rgba(12,18,6,.66)";
  const card = dark ? "rgba(255,255,255,.045)" : "#ffffff";
  const line = dark ? "rgba(200,243,29,.22)" : "rgba(12,18,6,.12)";

  return (
    <div id="top" className="min-h-screen overflow-x-clip font-sans antialiased transition-colors duration-500" style={{ background: bg, color: ink }}>
      {/* wave backdrop */}
      <svg className="pointer-events-none absolute left-0 top-0 h-[760px] w-full" viewBox="0 0 1440 760" preserveAspectRatio="none" aria-hidden>
        <path d="M0,560 C360,430 620,700 980,580 C1200,510 1340,560 1440,500 L1440,760 L0,760 Z" fill={LIME} opacity={dark ? 0.16 : 0.22} />
        <path d="M0,640 C400,540 760,740 1440,600 L1440,760 L0,760 Z" fill={LIME} opacity={dark ? 0.12 : 0.16} />
      </svg>

      <header className="relative z-20 mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 py-5 lg:px-8">
        <Logo dark={dark} />
        <nav className="hidden items-center gap-1 rounded-full border p-1.5 backdrop-blur lg:flex" style={{ borderColor: line, background: dark ? "rgba(10,14,8,.7)" : "rgba(255,255,255,.75)" }} aria-label="Main">
          {NAV.map(([label, href], i) => (
            <a key={label} href={href} className="rounded-full px-4 py-2 text-[14px] font-semibold transition hover:opacity-70"
              style={i === 0 ? { background: LIME2, color: "#0c1206" } : { color: ink }}>{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <button onClick={() => setDark(!dark)} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="flex h-11 w-11 items-center justify-center rounded-full border transition hover:scale-105" style={{ borderColor: line, background: card }}>
            {dark ? <Sun size={19} style={{ color: LIME2 }} /> : <Moon size={19} />}
          </button>
          <a href="#projects" className="hidden items-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold sm:flex"
            style={{ background: dark ? "transparent" : "#0c1206", color: dark ? ink : "#fff", border: `1px solid ${dark ? line : "#0c1206"}` }}>
            Explore <ArrowRight size={16} />
          </a>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="flex h-11 w-11 items-center justify-center rounded-full border lg:hidden" style={{ borderColor: line, background: card }}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
      {open && (
        <nav className="relative z-20 mx-5 rounded-3xl border p-3 lg:hidden" style={{ borderColor: line, background: card }} aria-label="Mobile">
          {NAV.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 font-semibold">{label}</a>
          ))}
        </nav>
      )}

      {/* HERO */}
      <section className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-8 px-5 pb-10 pt-6 lg:grid-cols-[1.05fr_1fr] lg:px-8 lg:pt-10">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold" style={{ borderColor: line, background: card }}>
            <span className="h-2 w-2 rounded-full" style={{ background: LIME }} />
            {dark ? "Innovating Beyond Limits" : "Innovating for a Smarter Tomorrow"}
          </span>
          <h1 className="mt-6 text-[clamp(52px,10vw,104px)] font-extrabold leading-[0.95] tracking-[-0.04em]">
            YS <span style={{ color: dark ? LIME2 : LIME }}>Labs</span>
          </h1>
          <p className="mt-2 text-[clamp(30px,5.4vw,54px)] font-bold leading-tight tracking-[-0.03em]">
            Dream. Build. <span style={{ color: dark ? LIME2 : LIME }}>{dark ? "Transform." : "Innovate."}</span>
          </p>
          <p className="mt-5 max-w-[520px] text-[16px] leading-relaxed" style={{ color: muted }}>
            A next-gen innovation studio from Indore crafting intelligent solutions,
            powerful tools and ideas for a better future — websites, ERP &amp; CRM,
            custom apps and AI WhatsApp tools.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="flex items-center gap-2 rounded-full px-7 py-4 text-[15px] font-bold shadow-lg transition hover:scale-[1.03]"
              style={{ background: dark ? LIME2 : "#0c1206", color: dark ? "#0c1206" : "#fff" }}>
              {dark ? "Explore Our Universe" : "Explore Our Projects"} <ArrowRight size={17} />
            </a>
            <a href="https://www.yslabs.xyz/store" className="flex items-center gap-3 text-[15px] font-semibold">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border" style={{ borderColor: line, background: card }}>
                <Play size={16} fill="currentColor" />
              </span>
              {dark ? "Watch Journey" : "See It Live"}
            </a>
          </div>
        </div>
        <Orbit dark={dark} />
      </section>

      {/* FEATURE BAR */}
      <section className="relative z-10 mx-auto max-w-[1320px] px-5 lg:px-8">
        <div className="grid gap-2 rounded-[28px] border p-3 backdrop-blur sm:grid-cols-2 lg:grid-cols-4"
          style={{ borderColor: line, background: dark ? "rgba(12,18,8,.72)" : "rgba(255,255,255,.82)" }}>
          {[
            { icon: Cpu, t: dark ? "Innovation First" : "AI & Tech", d: dark ? "Always ahead." : "Build intelligent solutions" },
            { icon: Rocket, t: dark ? "Build for Impact" : "Open Source", d: dark ? "Create real value." : "Explore & contribute" },
            { icon: BookOpen, t: dark ? "Open & Collaborative" : "Learning Resources", d: dark ? "Grow together." : "Grow your skills" },
            { icon: Sparkles, t: dark ? "Limitless Possibilities" : "Innovative Projects", d: dark ? "No boundaries." : "Turn ideas into reality" },
          ].map((f) => (
            <div key={f.t} className="flex items-center gap-4 rounded-3xl px-5 py-4">
              <f.icon size={30} style={{ color: dark ? LIME2 : LIME }} strokeWidth={1.7} />
              <div>
                <div className="text-[15px] font-bold">{f.t}</div>
                <div className="text-[13px]" style={{ color: muted }}>{f.d}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="relative z-10 mx-auto max-w-[1320px] px-5 py-20 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-2.5 text-[14px] font-bold">
              <span className="h-[3px] w-7 rounded-full" style={{ background: LIME }} />
              {dark ? "Our Creations" : "Our Projects"}
            </p>
            <h2 className="mt-4 text-[clamp(36px,5vw,54px)] font-extrabold leading-[1.02] tracking-[-0.03em]">
              Ideas that<br />Create <span style={{ color: dark ? LIME2 : LIME }}>Impact.</span>
            </h2>
            <p className="mt-4 max-w-[380px] text-[15px] leading-relaxed" style={{ color: muted }}>
              From AI-powered tools to real-world solutions, explore what we build.
            </p>
          </div>
          <a href="https://www.yslabs.xyz/store" className="flex items-center gap-2 rounded-full border px-5 py-3 text-[14px] font-bold" style={{ borderColor: line, background: card }}>
            View All Projects <ArrowRight size={16} />
          </a>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p) => (
            <a key={p.name} href={p.href} {...(p.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
              className="group relative min-h-[280px] overflow-hidden rounded-[26px] p-6 text-white shadow-xl transition hover:-translate-y-1.5"
              style={{ background: p.grad }}>
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full" style={{ background: `radial-gradient(circle, ${LIME}55, transparent 70%)` }} />
              <p.icon className="absolute bottom-16 right-5 opacity-25 transition group-hover:scale-110" size={120} strokeWidth={1} style={{ color: LIME2 }} />
              <span className="relative inline-flex items-center gap-2 rounded-full bg-black/45 px-3 py-1.5 text-[12px] font-bold backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: LIME2 }} /> {p.tag}
              </span>
              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-[24px] font-extrabold tracking-tight">{p.name}</h3>
                  <p className="mt-1 max-w-[300px] text-[13px] leading-relaxed text-white/70">{p.desc}</p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 backdrop-blur transition group-hover:rotate-45">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative z-10 mx-auto max-w-[1320px] px-5 pb-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr_.8fr]">
          <div className="relative overflow-hidden rounded-[30px] p-8 shadow-xl" style={{ background: dark ? "linear-gradient(150deg,#16220e,#050705)" : "linear-gradient(150deg,#dff3b8,#f4fae4)", border: `1px solid ${line}` }}>
            <Building2 size={150} strokeWidth={0.8} style={{ color: dark ? LIME2 : LIME }} className="opacity-80" />
            <div className="mt-4 flex items-center gap-3">
              <YsMark className="h-10 w-auto" />
              <div>
                <div className="font-extrabold">YS Labs</div>
                <div className="text-[13px]" style={{ color: muted }}>Learn • Build • Innovate</div>
              </div>
            </div>
          </div>
          <div>
            <p className="flex items-center gap-2.5 text-[14px] font-bold">
              <span className="h-2 w-2 rounded-full" style={{ background: LIME }} /> About YS Labs
            </p>
            <h2 className="mt-4 text-[clamp(32px,4.4vw,48px)] font-extrabold leading-[1.05] tracking-[-0.03em]">
              More Than a Lab —<br />A <span style={{ color: dark ? LIME2 : LIME }}>Movement.</span>
            </h2>
            <p className="mt-4 max-w-[520px] text-[15px] leading-relaxed" style={{ color: muted }}>
              YS Labs is a hub for innovation, where ideas evolve into impactful
              solutions. We explore, experiment and build for a smarter, brighter
              future — from Indore, India, with Team MATRIX.
            </p>
            <a href="#contact" className="mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-bold"
              style={{ background: dark ? "transparent" : "#0c1206", color: dark ? ink : "#fff", border: `1px solid ${dark ? line : "#0c1206"}` }}>
              Know More <ArrowRight size={16} />
            </a>
          </div>
          <div className="space-y-7 lg:border-l lg:pl-10" style={{ borderColor: line }}>
            {[
              { icon: Boxes, big: "5+", small: "Live Products & Tools" },
              { icon: Users, big: "Team MATRIX", small: "Builders & Learners" },
              { icon: Zap, big: "Indore", small: "India · Open to Build" },
            ].map((s) => (
              <div key={s.big} className="flex items-center gap-4">
                <s.icon size={34} strokeWidth={1.6} style={{ color: dark ? LIME2 : LIME }} />
                <div>
                  <div className="text-[24px] font-extrabold leading-none">{s.big}</div>
                  <div className="mt-1 text-[13px]" style={{ color: muted }}>{s.small}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div id="contact" className="relative mt-16 overflow-hidden rounded-[30px] px-7 py-10 sm:px-12"
          style={{ background: dark ? "linear-gradient(100deg,#16220e,#050705 70%)" : "linear-gradient(100deg,#eef9d2,#f8fbee 65%)", border: `1px solid ${line}` }}>
          <svg className="pointer-events-none absolute bottom-0 right-0 h-full w-[55%]" viewBox="0 0 600 220" preserveAspectRatio="none" aria-hidden>
            <path d="M0,220 C160,90 300,190 430,90 C510,30 570,60 600,20 L600,220 Z" fill={LIME} opacity={dark ? 0.35 : 0.55} />
            <path d="M120,220 C260,120 400,200 600,90 L600,220 Z" fill={LIME2} opacity={dark ? 0.25 : 0.5} />
          </svg>
          <div className="relative flex flex-wrap items-center justify-between gap-7">
            <div>
              <h2 className="text-[clamp(26px,3.6vw,40px)] font-extrabold tracking-[-0.02em]">
                Let&rsquo;s Build Something <span style={{ color: dark ? LIME2 : LIME }}>Extraordinary</span> Together.
              </h2>
              <p className="mt-2 text-[15px]" style={{ color: muted }}>Join our journey to learn, build and innovate.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full px-7 py-4 text-[15px] font-bold shadow-lg"
                style={{ background: "#0c1206", color: "#fff" }}>
                <MessageCircle size={17} style={{ color: LIME2 }} /> Join YS Labs <ArrowRight size={16} />
              </a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 rounded-full border px-6 py-4 text-[15px] font-bold" style={{ borderColor: line, background: card }}>
                <Bot size={17} /> {EMAIL}
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t" style={{ borderColor: line }}>
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-6 px-5 py-10 lg:px-8">
          <div>
            <Logo dark={dark} />
            <p className="mt-2 text-[13px]" style={{ color: muted }}>Dream. Build. Transform.</p>
          </div>
          <nav className="flex flex-wrap gap-x-7 gap-y-2 text-[14px] font-semibold" aria-label="Footer">
            {NAV.map(([label, href]) => <a key={label} href={href} className="hover:opacity-60">{label}</a>)}
          </nav>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp"
            className="flex h-11 w-11 items-center justify-center rounded-full border" style={{ borderColor: line, background: card }}>
            <MessageCircle size={19} />
          </a>
        </div>
        <div className="border-t" style={{ borderColor: line }}>
          <div className="mx-auto flex max-w-[1320px] flex-wrap justify-between gap-2 px-5 py-4 text-[13px] lg:px-8" style={{ color: muted }}>
            <span>© 2026 YS Labs. All rights reserved.</span>
            <span>Innovating. Always.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
