"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, MessageCircle, Mail, Phone, MapPin, Sparkles, Check } from "lucide-react";
import { SERVICES, WORK, PROCESS, MARQUEE_ITEMS, WHATSAPP_URL, EMAIL, PHONE_DISPLAY, PHONE_TEL } from "@/lib/data";

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    const fb = setTimeout(() => setOn(true), 900);
    return () => { io.disconnect(); clearTimeout(fb); };
  }, []);
  return <div ref={ref} className={className} style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(28px)", transition: `opacity .8s ${delay}ms cubic-bezier(.22,1,.36,1), transform .8s ${delay}ms cubic-bezier(.22,1,.36,1)` }}>{children}</div>;
}

const WORDS = ["websites", "ERP systems", "AI chatbots", "web apps", "WhatsApp bots"];

export default function NewHome() {
  const [word, setWord] = useState(0);
  const [form, setForm] = useState({ name: "", need: "Website Development", msg: "" });
  const [sent, setSent] = useState(false);
  useEffect(() => { const t = setInterval(() => setWord(w => (w + 1) % WORDS.length), 2200); return () => clearInterval(t); }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi YS Labs! I am ${form.name || "—"}. I need: ${form.need}. ${form.msg}`;
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`, "_blank");
    setSent(true);
  };

  return (
    <div className="relative overflow-x-clip">
      {/* ambient glows + grid */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-lime/15 blur-[140px]" />
        <div className="absolute right-[-200px] top-[45%] h-[420px] w-[420px] rounded-full bg-lime/8 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(244,241,234,.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(244,241,234,.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]" />
      </div>

      {/* NAV — floating glass pill */}
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <nav className="flex w-full max-w-5xl items-center justify-between gap-4 rounded-full border border-white/10 bg-ink/70 py-2.5 pl-5 pr-2.5 shadow-2xl shadow-black/50 backdrop-blur-xl">
          <a href="#" className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-lime font-display text-sm font-extrabold text-ink">YS</span>
            <span className="font-display text-lg font-bold tracking-tight">YS LABS</span>
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-mute sm:block">Indore</span>
          </a>
          <div className="hidden items-center gap-7 text-sm text-paper/80 md:flex">
            {[["Services", "#services"], ["Work", "#work"], ["Process", "#process"], ["About", "#about"]].map(([l, h]) => (
              <a key={h} href={h} className="transition hover:text-lime">{l}</a>
            ))}
          </div>
          <a href="#contact" className="group flex items-center gap-1.5 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-ink transition hover:brightness-110">
            Start a project <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </nav>
      </header>

      {/* HERO — kinetic type */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-16 pt-36 sm:px-8 sm:pt-44">
        <Reveal>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-lime">
            <Sparkles className="h-3.5 w-3.5" /> Small team · Indore · Real support
          </p>
        </Reveal>
        <h1 className="font-display font-extrabold uppercase leading-[0.92] tracking-tight">
          <Reveal><span className="block text-[15vw] sm:text-[7.5rem] lg:text-[9rem]">We build</span></Reveal>
          <Reveal delay={100}><span className="text-outline-lime block text-[15vw] sm:text-[7.5rem] lg:text-[9rem]">Software</span></Reveal>
          <Reveal delay={200}>
            <span className="block text-[15vw] sm:text-[7.5rem] lg:text-[9rem]">that <span className="font-serif normal-case italic font-semibold text-lime">works.</span></span>
          </Reveal>
        </h1>
        <Reveal delay={300}>
          <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-lg leading-relaxed text-paper/75">
              Websites, ERP, CRM and AI tools for real businesses — currently crafting{" "}
              <span key={word} className="inline-block font-serif italic text-lime" style={{ animation: "wordIn .5s cubic-bezier(.22,1,.36,1)" }}>{WORDS[word]}</span>
              {" "}that your team will actually use, every day.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={WHATSAPP_URL} target="_blank" className="flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 font-semibold text-ink transition hover:scale-[1.03] hover:brightness-110">
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </a>
              <a href="#work" className="flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 font-semibold transition hover:border-lime/60 hover:text-lime">
                See our work <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* hero bento strip */}
        <div className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[["4", "live products you can open today"], ["24×7", "AI assistant on your WhatsApp number"], ["1 team", "builds it, trains you, supports it"], ["0 templates", "built for your exact workflow"]].map(([n, d], i) => (
            <Reveal key={n} delay={i * 80}>
              <div className="group h-full rounded-3xl border border-white/8 bg-panel/80 p-5 backdrop-blur transition hover:-translate-y-1 hover:border-lime/40">
                <p className="font-display text-3xl font-extrabold text-lime sm:text-4xl">{n}</p>
                <p className="mt-1.5 text-sm leading-snug text-paper/65">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* MARQUEE */}
      <div className="relative z-10 -rotate-1 border-y border-lime/40 bg-lime py-3 text-ink">
        <div className="flex w-max animate-marquee gap-0 whitespace-nowrap font-display text-lg font-bold uppercase tracking-wide">
          {[0, 1].map(k => <span key={k} className="flex">{MARQUEE_ITEMS.concat(MARQUEE_ITEMS).map((m, i) => <span key={i} className="mx-5 flex items-center gap-10">{m}<span>✦</span></span>)}</span>)}
        </div>
      </div>

      {/* SERVICES — bento */}
      <section id="services" className="relative z-10 mx-auto max-w-7xl scroll-mt-28 px-5 py-24 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-lime">01 — Services</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-none sm:text-6xl">Everything your<br />business runs on<span className="text-lime">.</span></h2>
        </Reveal>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.index} delay={(i % 3) * 90} className={i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <article className={`group relative h-full overflow-hidden rounded-[1.75rem] border p-7 transition duration-300 hover:-translate-y-1.5 ${i === 4 ? "border-lime/50 bg-gradient-to-br from-lime/20 via-panel to-panel" : "border-white/8 bg-panel/80 hover:border-lime/40"}`}>
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-lime/12 text-lime transition group-hover:bg-lime group-hover:text-ink"><s.icon className="h-6 w-6" /></span>
                  <span className="font-mono text-sm text-paper/35">{s.index}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold leading-tight">{s.title}</h3>
                <p className="mt-2.5 leading-relaxed text-paper/65">{s.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map(t => <span key={t} className="rounded-full border border-white/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-paper/60">{t}</span>)}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="relative z-10 mx-auto max-w-7xl scroll-mt-28 px-5 py-10 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-lime">02 — Live work</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-none sm:text-6xl">Not mockups.<br /><span className="font-serif normal-case italic font-semibold text-lime">Open them.</span></h2>
        </Reveal>
        <div className="mt-12 grid gap-3 md:grid-cols-2">
          {WORK.map((w, i) => (
            <Reveal key={w.index} delay={(i % 2) * 90}>
              <a href={w.href} className={`group block h-full rounded-[1.75rem] border p-7 transition duration-300 hover:-translate-y-1.5 ${w.featured ? "border-lime bg-lime text-ink" : "border-white/8 bg-panel/80 hover:border-lime/40"}`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className={`font-mono text-[11px] uppercase tracking-[0.2em] ${w.featured ? "text-ink/60" : "text-lime"}`}>{w.category}{w.version ? ` · ${w.version}` : ""}</p>
                    <h3 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">{w.name}</h3>
                  </div>
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition group-hover:rotate-45 ${w.featured ? "border-ink/25" : "border-white/15 group-hover:border-lime group-hover:text-lime"}`}><ArrowUpRight className="h-5 w-5" /></span>
                </div>
                <p className={`mt-4 font-serif text-xl italic ${w.featured ? "text-ink/80" : "text-paper/85"}`}>“{w.tagline}”</p>
                <p className={`mt-1.5 ${w.featured ? "text-ink/70" : "text-paper/60"}`}>{w.desc}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="relative z-10 mx-auto max-w-7xl scroll-mt-28 px-5 py-24 sm:px-8">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-lime">03 — Process</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold uppercase leading-none sm:text-6xl">Idea to launch,<br />without the drama<span className="text-lime">.</span></h2>
        </Reveal>
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <Reveal key={p.index} delay={i * 90}>
              <div className="group h-full rounded-[1.75rem] border border-white/8 bg-panel/80 p-7 transition hover:border-lime/40">
                <p className="text-outline font-display text-6xl font-extrabold">{p.index}</p>
                <h3 className="mt-5 font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT + CONTACT */}
      <section id="about" className="relative z-10 mx-auto max-w-7xl scroll-mt-28 px-5 pb-24 sm:px-8">
        <div className="grid gap-3 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between rounded-[1.75rem] border border-white/8 bg-panel/80 p-8">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.25em] text-lime">04 — About</p>
                <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl">A small team from Indore that <span className="font-serif italic font-semibold text-lime">supports what it builds.</span></h2>
                <p className="mt-4 leading-relaxed text-paper/65">No sales desk, no hand-offs. You talk to the person who built your system — on WhatsApp, in your language, when you need it.</p>
              </div>
              <ul className="mt-8 space-y-3 text-sm">
                {[[MapPin, "Indore, Madhya Pradesh"], [Mail, EMAIL], [Phone, PHONE_DISPLAY]].map(([Icon, t]: any, i) => (
                  <li key={i} className="flex items-center gap-3 text-paper/75"><span className="grid h-9 w-9 place-items-center rounded-full bg-lime/12 text-lime"><Icon className="h-4 w-4" /></span>{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-3">
            <form id="contact" onSubmit={submit} className="h-full scroll-mt-28 rounded-[1.75rem] border border-lime/30 bg-gradient-to-br from-lime/12 via-panel to-panel p-8">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-lime">05 — Start</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Tell us what you need<span className="text-lime">.</span></h2>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-paper/55">Your name</span>
                  <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Rahul Sharma" className="w-full rounded-2xl border border-white/12 bg-ink/60 px-4 py-3.5 outline-none transition placeholder:text-paper/30 focus:border-lime" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-paper/55">I need</span>
                  <select value={form.need} onChange={e => setForm({ ...form, need: e.target.value })} className="w-full appearance-none rounded-2xl border border-white/12 bg-ink/60 px-4 py-3.5 outline-none transition focus:border-lime">
                    {SERVICES.map(s => <option key={s.index}>{s.title}</option>)}
                    <option>Something else</option>
                  </select>
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-widest text-paper/55">About your work</span>
                <textarea rows={3} value={form.msg} onChange={e => setForm({ ...form, msg: e.target.value })} placeholder="What do you run today on paper or registers?" className="w-full resize-none rounded-2xl border border-white/12 bg-ink/60 px-4 py-3.5 outline-none transition placeholder:text-paper/30 focus:border-lime" />
              </label>
              <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-lime py-4 font-display text-lg font-bold text-ink transition hover:scale-[1.01] hover:brightness-110 sm:w-auto sm:px-10">
                {sent ? <><Check className="h-5 w-5" /> Opening WhatsApp…</> : <><MessageCircle className="h-5 w-5" /> Send on WhatsApp</>}
              </button>
              <p className="mt-3 text-sm text-paper/50">Prefer email? <a className="text-lime underline-offset-4 hover:underline" href={`mailto:${EMAIL}`}>{EMAIL}</a> · <a className="text-lime underline-offset-4 hover:underline" href={PHONE_TEL}>{PHONE_DISPLAY}</a></p>
            </form>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 overflow-hidden border-t border-white/8 px-5 pb-10 pt-14 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-outline whitespace-nowrap text-center font-display text-[16vw] font-extrabold uppercase leading-none lg:text-[11rem]">YS LABS</p>
          <div className="mt-8 flex flex-col items-center justify-between gap-3 text-sm text-paper/50 sm:flex-row">
            <p>© 2026 YS Labs · Indore</p>
            <p className="font-mono text-xs uppercase tracking-widest">Websites · Apps · AI Tools</p>
            <a href={WHATSAPP_URL} target="_blank" className="text-lime hover:underline">WhatsApp us →</a>
          </div>
        </div>
      </footer>
      <style>{`@keyframes wordIn{from{opacity:0;transform:translateY(10px) rotate(2deg)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
