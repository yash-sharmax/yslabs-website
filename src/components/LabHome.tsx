"use client";
import { YsMark } from "@/components/YsLogo";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Plus,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Terminal,
  ChevronRight,
} from "lucide-react";
import { SERVICES, WORK, PROCESS, WHATSAPP_URL, EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/data";

/* ---------- interactive dot-grid canvas (hero) ---------- */
function DotCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let mx = -9999, my = -9999;
    const resize = () => {
      canvas.width = canvas.offsetWidth * devicePixelRatio;
      canvas.height = canvas.offsetHeight * devicePixelRatio;
    };
    resize();
    window.addEventListener("resize", resize);
    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = (e.clientX - r.left) * devicePixelRatio;
      my = (e.clientY - r.top) * devicePixelRatio;
    };
    window.addEventListener("pointermove", move);
    const draw = () => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);
      const gap = 34 * devicePixelRatio;
      for (let x = gap / 2; x < w; x += gap) {
        for (let y = gap / 2; y < h; y += gap) {
          const d = Math.hypot(x - mx, y - my);
          const near = Math.max(0, 1 - d / (190 * devicePixelRatio));
          const r = (1.4 + near * 4.2) * devicePixelRatio;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = near > 0.25 ? "#9ecb00" : "rgba(10,10,11,0.22)";
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden />;
}

/* ---------- typing terminal ---------- */
const TERM_LINES = [
  "$ yslabs init --project your-business",
  "→ understanding your workflow…",
  "→ building website / ERP / AI bot",
  "→ deployed ✓  live on your number",
  "$ support --whatsapp",
  "→ talking to the person who built it",
];
function TerminalBox() {
  const [shown, setShown] = useState(1);
  useEffect(() => {
    const t = setInterval(() => setShown((s) => (s >= TERM_LINES.length ? 1 : s + 1)), 1400);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative rotate-1 border-2 border-black bg-black text-left shadow-[10px_10px_0_#d4ff3f]">
      <div className="flex items-center gap-2 border-b border-white/15 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-white/50">
          <Terminal size={12} /> YS-LABS — CONSOLE
        </span>
      </div>
      <div className="min-h-[190px] px-5 py-5 font-mono text-[13px] leading-7 sm:text-sm">
        {TERM_LINES.slice(0, shown).map((l, i) => (
          <p key={i} className={l.startsWith("$") ? "text-[#d4ff3f]" : "text-white/80"}>
            {l}
          </p>
        ))}
        <span className="mt-1 inline-block h-4 w-2.5 animate-pulse bg-[#d4ff3f]" />
      </div>
    </div>
  );
}

const NAV = [
  { n: "01", label: "Start", href: "#top" },
  { n: "02", label: "Services", href: "#services" },
  { n: "03", label: "Work", href: "#work" },
  { n: "04", label: "Process", href: "#process" },
  { n: "05", label: "Contact", href: "#contact" },
];

export default function LabHome() {
  const [open, setOpen] = useState(4); // AI chatbots open by default
  const [form, setForm] = useState({ name: "", need: "Website", msg: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi YS Labs, I am ${form.name || "…"}. I need: ${form.need}. ${form.msg}`;
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="bg-[#f2f0e6] text-[#0a0a0b]">
      {/* ===== LEFT RAIL NAV (desktop) / TOP BAR (mobile) ===== */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b-2 border-black bg-[#f2f0e6] px-4 py-3 lg:inset-y-0 lg:right-auto lg:w-[76px] lg:flex-col lg:border-b-0 lg:border-r-2 lg:px-0 lg:py-6">
        <a href="#top" className="flex items-center gap-2 lg:flex-col lg:gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <YsMark className="h-9 w-auto" />
          <span className="font-display text-lg font-extrabold tracking-tight lg:hidden">YS LABS</span>
          <span className="hidden font-mono text-[11px] font-bold tracking-[0.35em] [writing-mode:vertical-rl] lg:block">
            YS LABS — INDORE
          </span>
        </a>
        <nav className="hidden flex-col items-center gap-7 lg:flex">
          {NAV.map((i) => (
            <a key={i.n} href={i.href} className="group text-center" title={i.label}>
              <span className="block font-mono text-[10px] text-black/40 group-hover:text-black">{i.n}</span>
              <span className="block text-[11px] font-bold uppercase tracking-widest [writing-mode:vertical-rl] group-hover:text-[#7aa300]">
                {i.label}
              </span>
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 bg-black px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#d4ff3f] transition hover:bg-[#d4ff3f] hover:text-black lg:px-2 lg:py-3 lg:[writing-mode:vertical-rl]"
        >
          <MessageCircle size={14} /> WhatsApp
        </a>
      </header>

      <div className="lg:pl-[76px]">
        {/* ===== HERO — split editorial + terminal ===== */}
        <section id="top" className="relative overflow-hidden pt-20 lg:pt-0">
          <DotCanvas />
          <div className="relative mx-auto grid max-w-[1500px] gap-12 px-5 pb-16 pt-8 sm:px-10 lg:min-h-screen lg:grid-cols-12 lg:items-center lg:px-14 lg:py-20">
            <div className="lg:col-span-7">
              <p className="mb-6 flex flex-wrap items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.25em]">
                <span className="bg-black px-2 py-1 text-[#d4ff3f]">Est. Indore, MP</span>
                <span>Websites · ERP · CRM · AI</span>
                <span className="hidden h-px flex-1 bg-black/30 sm:block" />
                <span className="hidden sm:inline">No. 001</span>
              </p>
              <h1 className="font-display font-extrabold uppercase leading-[0.88] tracking-tight">
                <span className="block text-[15vw] sm:text-[11vw] lg:text-[6rem] xl:text-[7rem]">Software</span>
                <span className="block text-[15vw] sm:text-[11vw] lg:text-[6rem] xl:text-[7rem]">
                  for{" "}
                  <span className="relative inline-block px-3">
                    <span className="absolute inset-x-0 bottom-1 top-3 -rotate-1 bg-[#d4ff3f]" />
                    <span className="relative font-serif normal-case italic">real</span>
                  </span>
                </span>
                <span className="block text-[15vw] sm:text-[11vw] lg:text-[6rem] xl:text-[7rem]">
                  businesses<span className="text-[#7aa300]">.</span>
                </span>
              </h1>
              <div className="mt-8 grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
                <p className="max-w-md text-base leading-relaxed text-black/70 sm:text-lg">
                  A small team from Indore. We build the website, the system and the
                  WhatsApp AI your business actually runs on — then we stay on
                  WhatsApp to support it.
                </p>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 border-2 border-black bg-[#d4ff3f] px-6 py-4 font-mono text-xs font-bold uppercase tracking-widest shadow-[6px_6px_0_#0a0a0b] transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
                >
                  Start a project
                  <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </a>
              </div>
              {/* index table, not cards */}
              <dl className="mt-12 border-t-2 border-black font-mono text-xs uppercase tracking-widest">
                {[
                  ["Live products", "04 — Store / Life Game / MathMitra / Staff Manager"],
                  ["Support", "Direct on WhatsApp, builder himself"],
                  ["Pricing", "Small-team honest, no agency markup"],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-col gap-1 border-b border-black/20 py-3 sm:flex-row sm:flex-wrap sm:justify-between sm:gap-2">
                    <dt className="font-bold">{k}</dt>
                    <dd className="text-black/60 sm:text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative lg:col-span-5 lg:pl-6">
              <p className="mb-4 text-right font-mono text-[11px] uppercase tracking-[0.3em] text-black/50">
                Fig. 01 — how it runs ↓
              </p>
              <TerminalBox />
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-black/60 lg:ml-auto lg:text-right">
                Not a template shop. First we understand the actual work —
                registers, enquiries, attendance — then build the smallest
                tool that does it well.
              </p>
            </div>
          </div>
        </section>

        {/* ===== SERVICES — black accordion index ===== */}
        <section id="services" className="bg-[#0a0a0b] text-[#f2f0e6]">
          <div className="mx-auto max-w-[1500px] px-5 py-20 sm:px-10 lg:px-14 lg:py-28">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-5xl font-extrabold uppercase leading-none sm:text-7xl">
                What we
                <br />
                <span className="font-serif normal-case italic text-[#d4ff3f]">make</span>
              </h2>
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/50">
                02 / Services — tap a row
              </p>
            </div>
            <div>
              {SERVICES.map((s, i) => {
                const isOpen = open === i;
                return (
                  <div key={s.index} className="border-t border-white/20 last:border-b">
                    <button
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-5 text-left sm:gap-8 sm:py-7"
                      aria-expanded={isOpen}
                    >
                      <span className="font-mono text-xs text-[#d4ff3f]">/{s.index}</span>
                      <span
                        className={`font-display text-2xl font-bold uppercase leading-tight tracking-tight transition-all sm:text-4xl lg:text-5xl ${
                          isOpen ? "translate-x-2 text-[#d4ff3f]" : "group-hover:translate-x-2"
                        }`}
                      >
                        {s.title}
                      </span>
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
                          isOpen ? "rotate-45 border-[#d4ff3f] bg-[#d4ff3f] text-black" : "border-white/30"
                        }`}
                      >
                        <Plus size={18} />
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-500 ${
                        isOpen ? "grid-rows-[1fr] pb-8 opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="grid gap-5 pl-10 pr-2 sm:pl-20 lg:grid-cols-2">
                          <p className="max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">{s.desc}</p>
                          <ul className="flex flex-wrap content-start gap-2 lg:justify-end">
                            {s.tags.map((t) => (
                              <li key={t} className="border border-white/25 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest">
                                {t}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===== WORK — horizontal scroll strip ===== */}
        <section id="work" className="overflow-hidden py-20 lg:py-28">
          <div className="mx-auto mb-10 flex max-w-[1500px] flex-wrap items-end justify-between gap-4 px-5 sm:px-10 lg:px-14">
            <h2 className="font-display text-5xl font-extrabold uppercase leading-none sm:text-7xl">
              Live <span className="font-serif normal-case italic text-[#7aa300]">work</span>
            </h2>
            <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-black/50">
              03 / Scroll sideways <ChevronRight size={14} />
            </p>
          </div>
          <div className="flex snap-x snap-mandatory gap-0 overflow-x-auto border-y-2 border-black [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {WORK.map((w, i) => (
              <a
                key={w.index}
                href={w.href}
                className={`group relative flex min-h-[430px] w-[85vw] shrink-0 snap-start flex-col justify-between border-r-2 border-black p-7 sm:w-[480px] sm:p-10 ${
                  i % 3 === 0
                    ? "bg-[#d4ff3f] text-black"
                    : i % 3 === 1
                      ? "bg-[#0a0a0b] text-[#f2f0e6]"
                      : "bg-white text-black"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-7xl font-extrabold leading-none opacity-25 sm:text-8xl">
                    {w.index}
                  </span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-current transition group-hover:rotate-45">
                    <ArrowUpRight size={20} />
                  </span>
                </div>
                <div>
                  <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.25em] opacity-60">
                    {w.category}
                    {w.version ? ` · ${w.version}` : ""}
                  </p>
                  <h3 className="font-display text-4xl font-extrabold uppercase leading-none sm:text-5xl">{w.name}</h3>
                  <p className="mt-3 font-serif text-xl italic">{w.tagline}</p>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed opacity-70">{w.desc}</p>
                  <p className="mt-6 font-mono text-[11px] font-bold uppercase tracking-widest underline underline-offset-4">
                    Open live →
                  </p>
                </div>
              </a>
            ))}
            <div className="flex min-h-[430px] w-[70vw] shrink-0 snap-start flex-col items-start justify-center gap-4 bg-[#f2f0e6] p-10 sm:w-[380px]">
              <p className="font-display text-3xl font-extrabold uppercase leading-tight">
                Your product
                <br />
                could be
                <br />
                <span className="font-serif normal-case italic text-[#7aa300]">next.</span>
              </p>
              <a href="#contact" className="border-2 border-black bg-black px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-widest text-[#d4ff3f]">
                Talk to us
              </a>
            </div>
          </div>
        </section>

        {/* ===== MANIFESTO + PROCESS timeline ===== */}
        <section id="process" className="border-t-2 border-black">
          <div className="mx-auto grid max-w-[1500px] gap-14 px-5 py-20 sm:px-10 lg:grid-cols-12 lg:px-14 lg:py-28">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-16">
                <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.3em] text-black/50">04 / How it works</p>
                <p className="font-serif text-3xl leading-snug sm:text-4xl">
                  “You talk to the person who{" "}
                  <span className="bg-[#d4ff3f] px-1">built it</span> — not a
                  sales desk, not a ticket queue.”
                </p>
                <p className="mt-6 max-w-md leading-relaxed text-black/65">
                  YS Labs is a small software team from Indore, Madhya Pradesh.
                  We build websites, ERP systems, CRM, custom web apps and AI
                  chatbots with WhatsApp automation — and we support what we build.
                </p>
              </div>
            </div>
            <ol className="relative lg:col-span-7 lg:pl-10">
              <span className="absolute bottom-2 left-[7px] top-2 w-0.5 bg-black/20 lg:left-[47px]" aria-hidden />
              {PROCESS.map((p) => (
                <li key={p.index} className="relative pb-12 pl-10 last:pb-0 lg:pl-16">
                  <span className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-black bg-[#d4ff3f] lg:left-[40px]" />
                  <p className="font-mono text-xs font-bold text-[#7aa300]">STEP {p.index}</p>
                  <h3 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
                    {p.title}
                  </h3>
                  <p className="mt-2 max-w-lg leading-relaxed text-black/65">{p.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===== CONTACT — full lime ===== */}
        <section id="contact" className="bg-[#d4ff3f]">
          <div className="mx-auto grid max-w-[1500px] gap-12 px-5 py-20 sm:px-10 lg:grid-cols-12 lg:px-14 lg:py-28">
            <div className="lg:col-span-6">
              <p className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.3em]">05 / Contact</p>
              <h2 className="font-display text-6xl font-extrabold uppercase leading-[0.9] sm:text-8xl">
                Talk
                <br />
                to <span className="font-serif normal-case italic">us</span>
              </h2>
              <div className="mt-10 space-y-3 font-mono text-sm">
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="flex items-center gap-3 font-bold underline-offset-4 hover:underline">
                  <MessageCircle size={17} /> WhatsApp — fastest reply
                </a>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 underline-offset-4 hover:underline">
                  <Mail size={17} /> {EMAIL}
                </a>
                <a href={PHONE_TEL} className="flex items-center gap-3 underline-offset-4 hover:underline">
                  <Phone size={17} /> {PHONE_DISPLAY}
                </a>
                <p className="flex items-center gap-3">
                  <MapPin size={17} /> Indore, Madhya Pradesh, India
                </p>
              </div>
            </div>
            <form onSubmit={submit} className="lg:col-span-6 lg:pt-16">
              <label className="block">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest">Your name</span>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Ramesh Gupta"
                  className="mt-1 w-full border-b-2 border-black bg-transparent py-3 text-lg outline-none placeholder:text-black/35 focus:border-b-4"
                />
              </label>
              <label className="mt-7 block">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest">I need</span>
                <select
                  value={form.need}
                  onChange={(e) => setForm({ ...form, need: e.target.value })}
                  className="mt-1 w-full border-b-2 border-black bg-transparent py-3 text-lg outline-none focus:border-b-4"
                >
                  {["Website", "ERP System", "CRM", "Custom Web App", "AI Chatbot / WhatsApp Automation", "Something else"].map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <label className="mt-7 block">
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest">About your work</span>
                <textarea
                  value={form.msg}
                  onChange={(e) => setForm({ ...form, msg: e.target.value })}
                  rows={3}
                  placeholder="What do you run today on paper / Excel / WhatsApp?"
                  className="mt-1 w-full resize-none border-b-2 border-black bg-transparent py-3 text-lg outline-none placeholder:text-black/35 focus:border-b-4"
                />
              </label>
              <button
                type="submit"
                className="mt-9 inline-flex items-center gap-2 border-2 border-black bg-black px-7 py-4 font-mono text-xs font-bold uppercase tracking-widest text-[#d4ff3f] shadow-[6px_6px_0_rgba(10,10,11,0.35)] transition hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
              >
                Send on WhatsApp <ArrowUpRight size={16} />
              </button>
            </form>
          </div>
        </section>

        {/* ===== FOOTER ===== */}
        <footer className="overflow-hidden bg-[#0a0a0b] text-[#f2f0e6]">
          <div className="mx-auto flex max-w-[1500px] flex-wrap justify-between gap-4 px-5 pt-12 font-mono text-[11px] uppercase tracking-widest text-white/50 sm:px-10 lg:px-14">
            <span>© 2026 YS Labs · Indore</span>
            <span className="flex gap-6">
              <a href="/store" className="hover:text-[#d4ff3f]">Store</a>
              <a href="/staffmanager/" className="hover:text-[#d4ff3f]">Staff Manager</a>
              <a href="/MathMitra" className="hover:text-[#d4ff3f]">MathMitra</a>
              <a href="/lifegame" className="hover:text-[#d4ff3f]">Life Game</a>
            </span>
          </div>
          <p className="select-none whitespace-nowrap text-center font-display text-[19vw] font-extrabold uppercase leading-[0.78] tracking-tight text-[#d4ff3f] lg:text-[15rem]">
            YS Labs
          </p>
        </footer>
      </div>
    </div>
  );
}
