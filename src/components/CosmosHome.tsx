"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Asterisk, Move } from "lucide-react";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, PROCESS, SERVICES, WHATSAPP_URL, WORK } from "@/lib/data";

/* ------------------------------------------------------------------ */
/*  YS LABS — "ACID ORBIT"                                            */
/*  Full-bleed lime scenes, generative canvas, draggable stickers,    */
/*  custom cursor, orbital service wheel, drag gallery.               */
/* ------------------------------------------------------------------ */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.18 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* Generative particle constellation (black on lime), mouse-reactive */
function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = 0, h = 0, raf = 0;
    const mouse = { x: -9999, y: -9999 };
    type P = { x: number; y: number; vx: number; vy: number; r: number };
    let pts: P[] = [];
    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(90, Math.floor((w * h) / 16000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45, vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2.2 + 0.8,
      }));
    };
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 16000) { p.vx += (dx / Math.sqrt(d2 + 1)) * 0.06; p.vy += (dy / Math.sqrt(d2 + 1)) * 0.06; }
        p.vx *= 0.985; p.vy *= 0.985;
        if (Math.abs(p.vx) < 0.08) p.vx += (Math.random() - 0.5) * 0.02;
        if (Math.abs(p.vy) < 0.08) p.vy += (Math.random() - 0.5) * 0.02;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const d = dx * dx + dy * dy;
          if (d < 15000) {
            ctx.strokeStyle = `rgba(10,10,11,${0.28 * (1 - d / 15000)})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      ctx.fillStyle = "rgba(10,10,11,0.85)";
      for (const p of pts) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
      raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top;
    };
    resize(); tick();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); window.removeEventListener("pointermove", onMove); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0" aria-hidden="true" />;
}

/* Custom cursor: dot + trailing ring, grows over interactive elements */
function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, big = false;
    const move = (e: PointerEvent) => {
      x = e.clientX; y = e.clientY;
      big = !!(e.target as HTMLElement).closest("a,button,[data-drag]");
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
    };
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      if (ring.current)
        ring.current.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%) scale(${big ? 2.1 : 1})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move);
    loop();
    return () => { window.removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-9 w-9 rounded-full border-2 border-black mix-blend-difference invert md:block" aria-hidden="true" />
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[91] hidden h-1.5 w-1.5 rounded-full bg-[#d4ff3f] mix-blend-difference md:block" aria-hidden="true" />
    </>
  );
}

/* Draggable sticker chip */
function Sticker({ label, className, rotate }: { label: string; className: string; rotate: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);
  return (
    <div
      ref={ref}
      data-drag
      role="presentation"
      className={`absolute z-20 cursor-grab touch-none select-none rounded-full border-2 border-black px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-widest shadow-[4px_4px_0_#0a0a0b] active:cursor-grabbing ${className}`}
      style={{ transform: `translate(${pos.x}px,${pos.y}px) rotate(${rotate})` }}
      onPointerDown={(e) => {
        drag.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y };
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        setPos({ x: drag.current.ox + e.clientX - drag.current.sx, y: drag.current.oy + e.clientY - drag.current.sy });
      }}
      onPointerUp={() => (drag.current = null)}
    >
      {label}
    </div>
  );
}

/* Rotating circular badge */
function OrbitBadge() {
  return (
    <div className="relative h-28 w-28 shrink-0 md:h-36 md:w-36" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="h-full w-full animate-[spin_16s_linear_infinite]">
        <defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
        <circle cx="50" cy="50" r="49" fill="#0a0a0b" />
        <text fill="#d4ff3f" fontSize="9.2" fontFamily="monospace" letterSpacing="2.5">
          <textPath href="#circ">YS LABS • INDORE • EST. FOR BUILDERS •</textPath>
        </text>
      </svg>
      <Asterisk className="absolute inset-0 m-auto h-9 w-9 text-[#d4ff3f]" />
    </div>
  );
}

const SHORT = ["Websites", "ERP", "CRM", "Web Apps", "AI Bots", "Software"];

/* Orbital service wheel */
function ServiceOrbit() {
  const [active, setActive] = useState(4);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % SERVICES.length), 3200);
    return () => clearInterval(t);
  }, [paused]);
  const svc = SERVICES[active];
  const Icon = svc.icon;
  return (
    <div
      className="grid items-center gap-10 lg:grid-cols-2"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="relative mx-auto aspect-square w-full max-w-[520px]">
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-black/30 animate-[spin_60s_linear_infinite]" />
        <div className="absolute inset-[16%] rounded-full border border-black/20" />
        <div className="absolute inset-[32%] rounded-full bg-black" />
        <div key={active} className="absolute inset-[32%] flex flex-col items-center justify-center text-center text-[#d4ff3f]">
          <Icon className="mb-1 h-8 w-8 md:h-10 md:w-10" />
          <span className="px-4 font-display text-sm font-bold uppercase leading-tight md:text-lg">{SHORT[active]}</span>
          <span className="mt-1 font-mono text-[10px] tracking-widest text-white/60">{svc.index} / 06</span>
        </div>
        {SERVICES.map((s, i) => {
          const angle = (i / SERVICES.length) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + 43 * Math.cos(angle);
          const y = 50 + 43 * Math.sin(angle);
          const on = i === active;
          return (
            <button
              key={s.index}
              onClick={() => setActive(i)}
              aria-label={s.title}
              className={`absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-black px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider transition-all duration-300 md:px-4 md:text-xs ${
                on ? "scale-110 bg-black text-[#d4ff3f] shadow-[5px_5px_0_rgba(10,10,11,0.35)]" : "bg-white text-black hover:bg-[#d4ff3f]"
              }`}
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <span className={on ? "text-white/50" : "text-black/40"}>{s.index}</span> {SHORT[i]}
            </button>
          );
        })}
      </div>
      <div key={`panel-${active}`} className="orbit-panel">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-black/50">Service {svc.index} — tap the orbit</p>
        <h3 className="mt-3 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight md:text-6xl">{svc.title}</h3>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-black/70">{svc.desc}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {svc.tags.map((t) => (
            <span key={t} className="rounded-full bg-black px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#d4ff3f]">{t}</span>
          ))}
        </div>
        <a href="#contact" className="group mt-8 inline-flex items-center gap-2 border-b-4 border-black pb-1 font-display text-lg font-bold uppercase">
          Build this for me
          <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>
      </div>
    </div>
  );
}

/* Drag-to-scroll work gallery */
function WorkGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ sx: number; sl: number } | null>(null);
  const [prog, setProg] = useState(0);
  const panels = ["bg-[#d4ff3f] text-black", "bg-white text-black", "bg-[#161616] text-white", "bg-[#d4ff3f] text-black"];
  return (
    <div>
      <div
        ref={ref}
        data-drag
        className="scrollbar-none -mx-5 flex cursor-grab gap-4 overflow-x-auto px-5 pb-2 active:cursor-grabbing md:-mx-10 md:px-10"
        onPointerDown={(e) => { drag.current = { sx: e.clientX, sl: ref.current!.scrollLeft }; }}
        onPointerMove={(e) => { if (drag.current && ref.current) ref.current.scrollLeft = drag.current.sl - (e.clientX - drag.current.sx); }}
        onPointerUp={() => (drag.current = null)}
        onPointerLeave={() => (drag.current = null)}
        onScroll={() => {
          const el = ref.current; if (!el) return;
          setProg(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
        }}
      >
        {WORK.map((w, i) => (
          <a
            key={w.index}
            href={w.href}
            draggable={false}
            className={`group relative flex min-h-[420px] w-[82vw] shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] p-7 sm:w-[440px] md:min-h-[480px] md:p-9 ${panels[i % panels.length]}`}
          >
            <span className="pointer-events-none absolute -right-4 -top-10 select-none font-display text-[11rem] font-extrabold leading-none opacity-15 md:text-[14rem]">{w.index}</span>
            <div className="relative flex items-start justify-between">
              <span className="rounded-full border-2 border-current px-3 py-1 font-mono text-[10px] uppercase tracking-widest">{w.category}</span>
              {w.version && <span className="font-mono text-xs opacity-60">{w.version}</span>}
            </div>
            <div className="relative">
              <p className="font-serif text-xl italic opacity-70">{w.tagline}</p>
              <h3 className="mt-1 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight md:text-6xl">{w.name}</h3>
              <p className="mt-4 max-w-xs leading-relaxed opacity-70">{w.desc}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-display font-bold uppercase">
                Open live
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-[#d4ff3f] transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </span>
            </div>
          </a>
        ))}
        <a href="#contact" draggable={false} className="flex min-h-[420px] w-[70vw] shrink-0 flex-col items-center justify-center gap-4 rounded-[2rem] border-2 border-dashed border-white/40 p-7 text-center text-white sm:w-[360px] md:min-h-[480px]">
          <span className="font-display text-4xl font-extrabold uppercase leading-none">Your product<br />here →</span>
          <span className="font-mono text-xs uppercase tracking-widest text-white/60">Next slot open</span>
        </a>
      </div>
      <div className="mt-6 flex items-center gap-4">
        <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-white/50"><Move className="h-4 w-4" /> Drag</span>
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/15">
          <div className="h-full rounded-full bg-[#d4ff3f] transition-[width] duration-150" style={{ width: `${8 + prog * 92}%` }} />
        </div>
      </div>
    </div>
  );
}

export default function CosmosHome() {
  useReveal();
  const [form, setForm] = useState({ name: "", need: "Website Development", message: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi YS Labs! I am ${form.name || "…"}. I need: ${form.need}. ${form.message}`;
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="bg-[#d4ff3f] text-black selection:bg-black selection:text-[#d4ff3f]">
      <Cursor />

      {/* ---------- SCENE 01 · ACID HERO ---------- */}
      <header className="relative flex min-h-svh flex-col overflow-hidden">
        <ParticleField />
        <nav className="relative z-30 flex items-center justify-between px-5 pt-5 md:px-10 md:pt-7">
          <a href="#" className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-black font-display text-sm font-extrabold text-[#d4ff3f]">YS</span>
            <span className="font-display text-lg font-extrabold uppercase tracking-tight">YS Labs<sup className="text-[10px]">®</sup></span>
          </a>
          <div className="hidden items-center gap-7 font-mono text-xs font-bold uppercase tracking-widest md:flex">
            <a href="#services" className="hover:underline hover:underline-offset-4">Services</a>
            <a href="#work" className="hover:underline hover:underline-offset-4">Work</a>
            <a href="#process" className="hover:underline hover:underline-offset-4">Process</a>
          </div>
          <a href="#contact" className="rounded-full bg-black px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-[#d4ff3f] shadow-[4px_4px_0_rgba(10,10,11,0.3)] transition-transform hover:-translate-y-0.5">
            Start a project
          </a>
        </nav>

        <Sticker label="✦ Websites" className="right-[6%] top-[19%] hidden bg-white md:block" rotate="6deg" />
        <Sticker label="AI WhatsApp Bots" className="right-[16%] top-[46%] hidden bg-black text-[#d4ff3f] lg:block" rotate="-5deg" />
        <Sticker label="ERP / CRM" className="left-[3%] top-[40%] hidden bg-white lg:block" rotate="-7deg" />
        <Sticker label="Drag me" className="bottom-[24%] right-[8%] bg-white md:hidden" rotate="5deg" />

        <div className="relative z-10 flex flex-1 flex-col justify-center px-5 py-14 md:px-10">
          <p className="mb-4 flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.35em] md:text-xs">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-black" />
            Software studio — Indore, India
          </p>
          <h1 className="font-display font-extrabold uppercase leading-[0.82] tracking-[-0.03em]">
            <span className="block text-[19vw] md:text-[15.5vw]">YS Labs</span>
            <span className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="text-[10.5vw] md:text-[7.2vw]">builds</span>
              <span className="rounded-full border-[3px] border-black px-5 pb-2 pt-0 leading-[1.05] font-serif text-[9vw] font-semibold normal-case italic tracking-normal md:px-8 md:text-[6vw]">software</span>
            </span>
            <span className="block text-[10.5vw] md:text-[7.2vw]">
              that <span className="bg-black px-4 text-[#d4ff3f]">works.</span>
            </span>
          </h1>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
            <p className="max-w-md text-lg font-medium leading-relaxed md:text-xl">
              Websites, ERP, CRM and AI WhatsApp bots for real businesses — built small, built fast, supported by the person who built it.
            </p>
            <div className="flex items-center gap-6">
              <OrbitBadge />
              <a href="#services" className="group flex flex-col items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest">
                Scroll
                <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-black transition-colors group-hover:bg-black group-hover:text-[#d4ff3f]">
                  <ArrowDown className="h-5 w-5 animate-bounce" />
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t-2 border-black px-5 py-3 font-mono text-[10px] font-bold uppercase tracking-widest md:px-10 md:text-[11px]">
          <span>22.7196° N, 75.8577° E</span>
          <span className="hidden sm:block">No templates. No sales desk.</span>
          <span>Scene 01 / 05</span>
        </div>
      </header>

      {/* ---------- DIAGONAL MARQUEE ---------- */}
      <div className="relative z-20 -my-5 -rotate-2 scale-[1.02] overflow-hidden bg-black py-3.5 text-[#d4ff3f]">
        <div className="flex w-max animate-[marquee_22s_linear_infinite] gap-0 whitespace-nowrap font-display text-xl font-extrabold uppercase tracking-tight md:text-2xl">
          {[0, 1].map((n) => (
            <span key={n} className="flex">
              {["Websites", "ERP Systems", "CRM", "AI Chatbots", "WhatsApp Automation", "Custom Apps"].map((s) => (
                <span key={s} className="flex items-center">{s}<Asterisk className="mx-5 h-6 w-6" /></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ---------- SCENE 02 · MANIFESTO (black) ---------- */}
      <section className="bg-black px-5 pb-24 pt-32 text-white md:px-10 md:pb-32 md:pt-40">
        <p data-reveal className="reveal font-mono text-xs uppercase tracking-[0.35em] text-[#d4ff3f]">Scene 02 — The idea</p>
        <h2 data-reveal className="reveal mt-8 max-w-6xl font-display text-4xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          Your business runs on <span className="font-serif normal-case italic text-[#d4ff3f]">registers,</span> sheets &amp; missed calls.{" "}
          <span className="text-white/40">We replace them with</span> one tool{" "}
          <span className="text-white/40">that fits how you</span> actually work.
        </h2>
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-white/15 sm:grid-cols-3" data-reveal>
          {[
            ["04", "Live products shipped"],
            ["24×7", "AI answering on WhatsApp"],
            ["01", "Person who builds & supports"],
          ].map(([num, label]) => (
            <div key={label} className="reveal bg-black p-7 md:p-9">
              <p className="font-display text-6xl font-extrabold text-[#d4ff3f] md:text-7xl">{num}</p>
              <p className="mt-2 font-mono text-xs uppercase tracking-widest text-white/60">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- SCENE 03 · SERVICE ORBIT (white) ---------- */}
      <section id="services" className="bg-[#f7f6f0] px-5 py-24 md:px-10 md:py-32">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p data-reveal className="reveal font-mono text-xs uppercase tracking-[0.35em] text-black/50">Scene 03 — Services in orbit</p>
            <h2 data-reveal className="reveal mt-4 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight md:text-7xl">
              Pick your<br /><span className="font-serif normal-case italic font-semibold">weapon.</span>
            </h2>
          </div>
          <p data-reveal className="reveal max-w-xs text-black/60">Six things we build. They orbit on their own — tap any one to pull it into the centre.</p>
        </div>
        <div data-reveal className="reveal"><ServiceOrbit /></div>
      </section>

      {/* ---------- SCENE 04 · WORK DRAG GALLERY (black) ---------- */}
      <section id="work" className="overflow-hidden bg-black px-5 py-24 text-white md:px-10 md:py-32">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p data-reveal className="reveal font-mono text-xs uppercase tracking-[0.35em] text-[#d4ff3f]">Scene 04 — Live work</p>
            <h2 data-reveal className="reveal mt-4 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight md:text-7xl">
              Already<br />running<span className="text-[#d4ff3f]">.</span>
            </h2>
          </div>
          <p data-reveal className="reveal max-w-xs text-white/60">Not mockups. Every panel opens a real, live product. Grab and drag.</p>
        </div>
        <div data-reveal className="reveal"><WorkGallery /></div>
      </section>

      {/* ---------- SCENE 05 · PROCESS STAIRCASE (lime) ---------- */}
      <section id="process" className="bg-[#d4ff3f] px-5 py-24 md:px-10 md:py-32">
        <p data-reveal className="reveal font-mono text-xs font-bold uppercase tracking-[0.35em]">Scene 05 — How it happens</p>
        <h2 data-reveal className="reveal mt-4 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight md:text-7xl">
          Four steps.<br /><span className="font-serif normal-case italic font-semibold">No drama.</span>
        </h2>
        <div className="mt-16 flex flex-col gap-4">
          {PROCESS.map((p, i) => (
            <div
              key={p.index}
              data-reveal
              className="reveal group flex flex-col gap-3 rounded-[1.75rem] border-2 border-black bg-[#d4ff3f] p-6 shadow-[6px_6px_0_#0a0a0b] transition-colors hover:bg-black hover:text-[#d4ff3f] sm:flex-row sm:items-center sm:gap-8 md:p-8"
              style={{ marginLeft: `${i * 6}%`, width: `${100 - i * 6}%` }}
            >
              <span className="font-display text-5xl font-extrabold md:text-6xl">{p.index}</span>
              <div>
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight md:text-3xl">{p.title}</h3>
                <p className="mt-1 max-w-xl opacity-70">{p.desc}</p>
              </div>
              <ArrowUpRight className="ml-auto hidden h-8 w-8 shrink-0 transition-transform group-hover:rotate-45 sm:block" />
            </div>
          ))}
        </div>
      </section>

      {/* ---------- CONTACT (black, giant) ---------- */}
      <section id="contact" className="relative overflow-hidden bg-black px-5 pb-10 pt-24 text-white md:px-10 md:pt-32">
        <p data-reveal className="reveal font-mono text-xs uppercase tracking-[0.35em] text-[#d4ff3f]">Final scene — Your move</p>
        <h2 data-reveal className="reveal mt-6 font-display font-extrabold uppercase leading-[0.85] tracking-tight">
          <span className="block text-[16vw] md:text-[11vw]">Let&apos;s build</span>
          <span className="block text-[16vw] text-[#d4ff3f] md:text-[11vw]">yours<span className="text-white">.</span></span>
        </h2>
        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <form onSubmit={submit} data-reveal className="reveal flex flex-col gap-7">
            <label className="block">
              <span className="font-mono text-[11px] uppercase tracking-widest text-white/50">Your name</span>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Sharma Traders"
                className="mt-2 w-full border-b-2 border-white/25 bg-transparent pb-3 font-display text-2xl font-bold outline-none transition-colors placeholder:text-white/25 focus:border-[#d4ff3f]"
              />
            </label>
            <label className="block">
              <span className="font-mono text-[11px] uppercase tracking-widest text-white/50">I need</span>
              <select
                value={form.need}
                onChange={(e) => setForm({ ...form, need: e.target.value })}
                className="mt-2 w-full appearance-none border-b-2 border-white/25 bg-transparent pb-3 font-display text-2xl font-bold outline-none transition-colors focus:border-[#d4ff3f] [&>option]:bg-black"
              >
                {SERVICES.map((s) => <option key={s.index}>{s.title}</option>)}
                <option>Something else</option>
              </select>
            </label>
            <label className="block">
              <span className="font-mono text-[11px] uppercase tracking-widest text-white/50">Tell us in one line</span>
              <input
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="e.g. Attendance + salary for 20 staff"
                className="mt-2 w-full border-b-2 border-white/25 bg-transparent pb-3 font-display text-2xl font-bold outline-none transition-colors placeholder:text-white/25 focus:border-[#d4ff3f]"
              />
            </label>
            <button type="submit" className="group mt-2 inline-flex w-fit items-center gap-3 rounded-full bg-[#d4ff3f] px-8 py-4 font-display text-lg font-extrabold uppercase text-black transition-transform hover:-translate-y-1">
              Send on WhatsApp
              <ArrowUpRight className="h-6 w-6 transition-transform group-hover:rotate-45" />
            </button>
          </form>
          <div data-reveal className="reveal flex flex-col justify-end gap-6">
            <a href={PHONE_TEL} className="group">
              <span className="font-mono text-[11px] uppercase tracking-widest text-white/50">Call / WhatsApp</span>
              <span className="block font-display text-3xl font-extrabold tracking-tight group-hover:text-[#d4ff3f] md:text-4xl">{PHONE_DISPLAY}</span>
            </a>
            <a href={`mailto:${EMAIL}`} className="group">
              <span className="font-mono text-[11px] uppercase tracking-widest text-white/50">Email</span>
              <span className="block break-all font-display text-3xl font-extrabold tracking-tight group-hover:text-[#d4ff3f] md:text-4xl">{EMAIL}</span>
            </a>
            <p className="max-w-sm text-white/55">
              Small team from Indore. You talk to the person who builds it — before, during and after launch.
            </p>
          </div>
        </div>
        <footer className="mt-20 border-t border-white/15 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-white/45">
            <span>© 2026 YS Labs — Indore, India</span>
            <span>Websites · ERP · CRM · AI Bots</span>
            <a href="#" className="hover:text-[#d4ff3f]">Back to top ↑</a>
          </div>
          <p aria-hidden="true" className="pointer-events-none -mb-[4vw] mt-4 select-none text-center font-display text-[19vw] font-extrabold uppercase leading-none tracking-tight text-white/[0.07]">
            YS Labs
          </p>
        </footer>
      </section>

      <style jsx global>{`
        .reveal { opacity: 0; transform: translateY(36px); transition: opacity .8s cubic-bezier(.22,1,.36,1), transform .8s cubic-bezier(.22,1,.36,1); }
        .reveal.is-in { opacity: 1; transform: none; }
        .orbit-panel { animation: orbitIn .45s cubic-bezier(.22,1,.36,1); }
        @keyframes orbitIn { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
        .scrollbar-none { scrollbar-width: none; }
        .scrollbar-none::-webkit-scrollbar { display: none; }
        @media (prefers-reduced-motion: reduce) {
          .reveal { opacity: 1; transform: none; transition: none; }
        }
      `}</style>
    </div>
  );
}
