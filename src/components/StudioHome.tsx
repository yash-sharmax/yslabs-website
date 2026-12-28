"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Check, Clock3,
  GraduationCap, Mail, MapPin, Menu, MessageCircle, Phone, Plus,
  Rocket, Store, Trash2, X,
} from "lucide-react";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, PROCESS, SERVICES as ALL_SERVICES, WHATSAPP_URL } from "@/lib/data";
import YsLogo from "@/components/YsLogo";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const LIME = "#8fce00";
const INK = "#0b0c0a";
const NAV = [["Home", "/"], ["Services", "/services"], ["Work", "/work"], ["Insights", "/insights"], ["Contact", "/contact"]] as const;

function Logo() {
  return <a href="/" aria-label="YS Labs — Learn, Build, Innovate"><YsLogo tagline /></a>;
}

/* Section label like a lab-notebook margin note: index + rule + mono caps */
function SectionHead({ index, label, title, right }: { index: string; label: string; title: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] opacity-60">
        <span className="bg-[#8fce00] px-1.5 py-0.5 font-bold text-[#0b0c0a] opacity-100">{index}</span>
        <span>{label}</span>
        <span className="h-px flex-1 bg-current opacity-25" aria-hidden />
        <span className="hidden sm:block">YS Labs / Indore</span>
      </div>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
        <h2 className="max-w-[720px] text-[clamp(30px,5vw,48px)] font-extrabold leading-[1.02] tracking-[-0.03em]">{title}</h2>
        {right}
      </div>
    </div>
  );
}
const Serif = ({ children }: { children: React.ReactNode }) => (
  <em className="font-serif font-medium italic tracking-normal" style={{ fontFamily: "var(--font-fraunces), Georgia, serif" }}>{children}</em>
);

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="studio-header sticky top-0 z-50 border-b-2 border-current/80">
      <div className="mx-auto flex h-[76px] max-w-[1400px] items-stretch justify-between gap-4 px-5 lg:px-10">
        <div className="flex items-center"><Logo /></div>
        <nav className="hidden items-stretch lg:flex" aria-label="Main">
          {NAV.map(([label, href], i) => (
            <a key={label} href={href} data-active={pathname === href || undefined}
              className="group relative flex flex-col justify-center border-l border-current/15 px-5 text-[14px] font-semibold last:border-r">
              <span className="font-mono text-[9px] tracking-[0.2em] opacity-50">0{i + 1}</span>
              {label}
              <span className={`absolute inset-x-0 bottom-0 h-[3px] bg-[#8fce00] transition-transform ${pathname === href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} aria-hidden />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <ThemeToggle className="border-current/25" />
          <Button asChild className="hidden sm:inline-flex"><a href="/contact">Start a Project <ArrowUpRight /></a></Button>
          <button onClick={() => setOpen(!open)} aria-label="Menu" className="flex h-10 w-10 items-center justify-center border border-current/25 lg:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-current/15 lg:hidden" aria-label="Mobile">
          {NAV.map(([label, href], i) => (
            <a key={label} href={href} onClick={() => setOpen(false)}
              className="flex items-baseline gap-3 border-b border-current/10 px-5 py-3.5 text-[17px] font-bold">
              <span className="font-mono text-[10px] tracking-[0.2em] opacity-50">0{i + 1}</span>{label}
              {pathname === href && <span className="ml-auto h-2 w-2 bg-[#8fce00]" aria-hidden />}
            </a>
          ))}
          <div className="p-5"><Button asChild size="lg" className="w-full"><a href="/contact" onClick={() => setOpen(false)}>Start a Project <ArrowUpRight /></a></Button></div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="lab-ruled relative overflow-hidden border-b-2 border-current/80">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] [&>*]:min-w-0 lg:grid-cols-[64px_minmax(0,1fr)]">
        {/* vertical rail */}
        <div className="hidden border-r border-current/15 lg:flex lg:flex-col lg:items-center lg:justify-between lg:py-10" aria-hidden>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-50 [writing-mode:vertical-rl]">Est. Indore — Madhya Pradesh</span>
          <span className="h-16 w-px bg-current opacity-25" />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-50 [writing-mode:vertical-rl]">Learn · Build · Innovate</span>
        </div>
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-12 px-5 pb-14 pt-10 [&>*]:min-w-0 lg:px-12 lg:pb-20 lg:pt-16 xl:grid-cols-[1.08fr_0.92fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <Badge><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0b0c0a]" /> Taking new projects</Badge>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] opacity-60">Software studio — not an agency desk</span>
            </div>
            <h1 className="mt-7 text-[clamp(42px,9vw,84px)] font-extrabold leading-[0.96] tracking-[-0.04em]">
              Software for<br />
              the way your<br />
              work <Serif>actually</Serif> runs<span className="text-[#74ad00]">.</span>
            </h1>
            <p className="mt-7 max-w-[520px] text-[17px] leading-relaxed opacity-70">
              Websites, ERP &amp; CRM systems and AI WhatsApp tools for schools and
              businesses in Indore — built small, shipped live, supported by the
              person who built them.
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <Button asChild variant="lime" size="lg"><a href="/work">See live work <ArrowUpRight /></a></Button>
              <Button asChild variant="outline" size="lg"><a href="/contact">Tell us your problem</a></Button>
            </div>
            <dl className="mt-12 grid max-w-[560px] grid-cols-3 divide-x divide-current/15 border-y border-current/15">
              {[["03", "products live today"], ["24×7", "Kavya answers"], ["01", "team, direct support"]].map(([n, l]) => (
                <div key={l} className="px-4 py-4 first:pl-0">
                  <dt className="sr-only">{l}</dt>
                  <dd className="text-[26px] font-extrabold tracking-tight">{n}</dd>
                  <dd className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] opacity-55">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* pinned spec-sheet stack, deliberately off-grid */}
          <div className="relative mx-auto w-full min-w-0 max-w-[560px] pt-4 xl:pt-10">
            <figure className="relative rotate-[1.2deg] border-2 border-[#0b0c0a] bg-white shadow-[10px_10px_0_#0b0c0a]">
              <span className="absolute -top-3 left-6 z-10 -rotate-2 bg-[#8fce00] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0b0c0a]">Fig. 01 — Staff Manager, live</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/work/staffmanager.jpg" alt="Staff Manager attendance and salary dashboard" className="aspect-[4/3] w-full object-cover object-top" />
              <figcaption className="flex items-center justify-between border-t-2 border-[#0b0c0a] bg-white px-4 py-3 text-[#0b0c0a]">
                <span className="text-[13px] font-bold">Attendance &amp; salary, one place</span>
                <a href="/staffmanager/" className="flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] underline underline-offset-4">Open <ArrowUpRight size={13} /></a>
              </figcaption>
            </figure>
            <div className="relative z-10 -mt-8 ml-auto w-[78%] -rotate-1 border border-current/25 bg-[var(--studio-bg)] p-4 shadow-[6px_6px_0_rgba(143,206,0,0.9)] sm:-mr-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-55">Also on the bench</p>
              <ul className="mt-2.5 space-y-1.5 text-[14px] font-semibold">
                <li className="flex justify-between gap-3"><a href="/MathMitra" className="underline-offset-4 hover:underline">MathMitra — formula library</a><span className="font-mono text-[11px] opacity-50">v1.2.4</span></li>
                <li className="flex justify-between gap-3"><a href="/lifegame" className="underline-offset-4 hover:underline">Life Game — habit game</a><span className="font-mono text-[11px] opacity-50">v2.11.7</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* ticker */}
      <div className="overflow-hidden border-t-2 border-[#0b0c0a] bg-[#0b0c0a] py-2.5 text-[#f6f6f0]" aria-hidden>
        <div className="animate-marquee flex w-max gap-0 whitespace-nowrap font-mono text-[12px] uppercase tracking-[0.22em]">
          {[0, 1].map((k) => (
            <span key={k} className="flex">
              {["Websites", "ERP systems", "CRM", "Custom apps", "AI chatbots", "WhatsApp automation", "Indore, India"].map((x) => (
                <span key={x} className="flex items-center">{x}<span className="mx-5 inline-block h-1.5 w-1.5 bg-[#8fce00]" /></span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* Services as a numbered index — rows, not a card grid */
export function Services({ preview = false }: { preview?: boolean }) {
  const list = preview ? ALL_SERVICES.slice(0, 4) : ALL_SERVICES;
  return (
    <section id="services" className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10 lg:py-20">
      <SectionHead index="01" label="What we do" title={<>Six ways we can <Serif>help.</Serif></>}
        right={<Button asChild variant="outline"><a href={preview ? "/services" : "/contact"}>{preview ? "All services" : "Start a Project"} <ArrowRight /></a></Button>} />
      <Accordion type="single" collapsible defaultValue={list[0]?.index} className="border-t-2 border-current/80">
        {list.map((sv) => (
          <AccordionItem key={sv.title} value={sv.index} className="border-current/20">
            <AccordionTrigger className="items-center py-5 hover:no-underline sm:py-6">
              <span className="flex min-w-0 items-baseline gap-4 sm:gap-7">
                <span className="font-mono text-[12px] tracking-[0.18em] opacity-45">{sv.index}</span>
                <span className="text-[clamp(19px,3.4vw,30px)] font-extrabold tracking-[-0.02em]">{sv.title}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <div className="grid gap-5 pb-2 pl-10 pr-2 sm:pl-[68px] md:grid-cols-[1fr_auto] md:items-end">
                <div>
                  <p className="max-w-[620px] text-[15px] leading-relaxed opacity-70">{sv.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {sv.tags.map((t) => <Badge key={t} variant="outline">{t}</Badge>)}
                  </div>
                </div>
                <Button asChild variant="lime"><a href={`/contact?service=${encodeURIComponent(sv.title)}`}>Start with this <ArrowUpRight /></a></Button>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      {preview && <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] opacity-55">+ AI chatbots &amp; software development — see all six</p>}
    </section>
  );
}

type WorkCard = { name: string; short: string; cat: string; metric: string; metricLabel: string; href: string; kind: "web" | "mobile" | "ai"; img: string; note: string };
const WORK_CARDS: WorkCard[] = [
  { name: "Staff Manager — Attendance & Salary", short: "Staff Manager", cat: "Business tool", metric: "v3.1.1", metricLabel: "PIN lock · Excel export", href: "/staffmanager/", kind: "web", img: "/work/staffmanager.jpg", note: "Daily and monthly pay for staff, without the register." },
  { name: "MathMitra — Formula Library", short: "MathMitra", cat: "Education", metric: "v1.2.4", metricLabel: "Free for students", href: "/MathMitra", kind: "mobile", img: "/work/mathmitra.jpg", note: "Every first-year engineering maths formula, one app." },
  { name: "Life Game — Habit Game", short: "Life Game", cat: "Simulation", metric: "v2.11.7", metricLabel: "XP · Streaks · Levels", href: "/lifegame", kind: "mobile", img: "/work/lifegame.jpg", note: "Everyday habits turned into a game you keep playing." },
];

export function Work({ preview = false }: { preview?: boolean }) {
  const [filter, setFilter] = useState<"all" | WorkCard["kind"]>("all");
  const shown = WORK_CARDS.filter((w) => filter === "all" || w.kind === filter);
  return (
    <section id="work" className="border-y-2 border-current/80">
      <div className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10 lg:py-20">
        <SectionHead index="02" label="Selected work" title={<>Built, shipped, <Serif>still running.</Serif></>}
          right={
            <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
              <TabsList aria-label="Filter work">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="web">Web</TabsTrigger>
                <TabsTrigger value="mobile">Mobile</TabsTrigger>
              </TabsList>
            </Tabs>
          } />
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((w, i) => (
            <a key={w.name} href={w.href} className={`group block ${i === 1 ? "lg:translate-y-10" : ""} ${i === 2 ? "lg:translate-y-4" : ""}`}>
              <figure className="relative border-2 border-current/80 shadow-[8px_8px_0_rgba(11,12,10,0.14)] transition-transform duration-300 group-hover:-translate-y-1.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.img} alt={`${w.name} screenshot`} loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
                <span className="absolute left-3 top-3 bg-[#8fce00] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0b0c0a]">● Live</span>
                <span className="absolute bottom-3 right-3 bg-[#0b0c0a] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f6f6f0]">Fig. 0{i + 1}</span>
              </figure>
              <div className="mt-5 flex items-start justify-between gap-4 border-t border-current/20 pt-4">
                <div>
                  <h3 className="text-[19px] font-extrabold tracking-tight underline-offset-4 group-hover:underline">{w.short}</h3>
                  <p className="mt-1 text-[14px] leading-relaxed opacity-65">{w.note}</p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] opacity-50">{w.cat} · {w.metricLabel}</p>
                </div>
                <span className="shrink-0 border border-current/25 px-2 py-1 font-mono text-[11px] font-bold">{w.metric}</span>
              </div>
            </a>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-current/20 pt-6 lg:mt-24">
          <p className="max-w-[480px] text-[15px] opacity-70">Open any of them — they are live right now, not mockups in a deck.</p>
          <Button asChild><a href={preview ? "/work" : "/contact"}>{preview ? "Full work page" : "Start a Project"} <ArrowUpRight /></a></Button>
        </div>
      </div>
    </section>
  );
}

/* Web3Forms: form message seedhe team.yslabs@gmail.com par aata hai. */
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "c92d43c6-b677-4d67-b8e4-6f83c9444d3d";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [org, setOrg] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [preferred, setPreferred] = useState("");
  const [replyError, setReplyError] = useState(false);
  const [idea, setIdea] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("service");
    if (q && ALL_SERVICES.some((sv) => sv.title === q)) setService(q);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!preferred) { setReplyError(true); document.getElementById("cf-reply")?.focus(); return; }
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
          name, email, phone: phone.trim(),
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
  const select = "flex h-11 w-full border border-black/20 bg-transparent px-3.5 text-[15px] outline-none focus-visible:border-[#74ad00] focus-visible:ring-[3px] focus-visible:ring-[#8fce00]/30";
  const optional = <span className="normal-case tracking-normal opacity-50">(optional)</span>;
  return (
    <Card className="border-2 border-current/80 py-0 shadow-[10px_10px_0_rgba(143,206,0,0.85)]">
      <CardContent className="p-6 sm:p-9">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-60">Form 01 — New enquiry</p>
          <Badge variant="outline">Free consultation</Badge>
        </div>
        <h2 className="mt-4 text-[clamp(26px,4vw,36px)] font-extrabold leading-tight tracking-[-0.02em]">
          Tell us the problem.<br /><Serif>We&rsquo;ll reply with a plan.</Serif>
        </h2>
        {status === "success" ? (
          <div className="mt-8 border-2 border-dashed border-current/30 px-6 py-10 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center bg-[#8fce00] text-[#0b0c0a]"><Check size={26} strokeWidth={3} /></span>
            <p className="mt-4 text-[19px] font-extrabold">Message sent</p>
            <p className="mt-1 text-[14px] opacity-65">Thank you{name ? `, ${name.split(" ")[0]}` : ""}. We will reply on your {preferred.toLowerCase()}.</p>
            <Button variant="outline" className="mt-6" onClick={() => { setStatus("idle"); setIdea(""); }}>Send another message</Button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-8 flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2"><Label htmlFor="cf-name">Your name</Label>
                <Input id="cf-name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rahul Sharma" /></div>
              <div className="space-y-2"><Label htmlFor="cf-email">Your email</Label>
                <Input id="cf-email" required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></div>
              <div className="space-y-2"><Label htmlFor="cf-phone">Phone / WhatsApp <span aria-hidden className="text-[#74ad00]">*</span></Label>
                <Input id="cf-phone" required pattern="[0-9+()\-\s]{10,16}" title="Enter a valid phone / WhatsApp number" type="tel" autoComplete="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 ..." /></div>
              <div className="space-y-2"><Label htmlFor="cf-org">Business / school {optional}</Label>
                <Input id="cf-org" autoComplete="organization" value={org} onChange={(e) => setOrg(e.target.value)} placeholder="e.g. ABC School, Indore" /></div>
              <div className="space-y-2"><Label htmlFor="cf-service">What do you need? {optional}</Label>
                <select id="cf-service" value={service} onChange={(e) => setService(e.target.value)} className={select}>
                  <option value="">Not sure yet</option>
                  {ALL_SERVICES.map((sv) => <option key={sv.title} value={sv.title}>{sv.title}</option>)}
                  <option value="Something else">Something else</option>
                </select></div>
              <div className="space-y-2"><Label htmlFor="cf-budget">Budget range {optional}</Label>
                <select id="cf-budget" value={budget} onChange={(e) => setBudget(e.target.value)} className={select}>
                  <option value="">Prefer not to say</option><option>Under ₹10,000</option>
                  <option>₹10,000 – ₹25,000</option><option>₹25,000 – ₹50,000</option><option>₹50,000+</option>
                </select></div>
              <div className="space-y-2"><Label htmlFor="cf-timeline">When do you need it? {optional}</Label>
                <select id="cf-timeline" value={timeline} onChange={(e) => setTimeline(e.target.value)} className={select}>
                  <option value="">No fixed date</option><option>As soon as possible</option>
                  <option>Within a month</option><option>1–3 months</option><option>Just exploring</option>
                </select></div>
              <div className="space-y-2">
                <Label>Reply on <span aria-hidden className="text-[#74ad00]">*</span></Label>
                <div id="cf-reply" tabIndex={-1} role="radiogroup" aria-label="Preferred contact" aria-required="true" aria-invalid={replyError}
                  className={`flex border p-1 outline-none ${replyError ? "border-red-500 ring-[3px] ring-red-500/25" : "border-black/20"}`}>
                  {["Email", "WhatsApp", "Call"].map((x) => (
                    <button key={x} type="button" role="radio" aria-checked={preferred === x}
                      onClick={() => { setPreferred(x); setReplyError(false); }}
                      className={`flex-1 py-2 font-mono text-[12px] font-bold uppercase tracking-[0.1em] transition ${preferred === x ? "bg-[#0b0c0a] text-[#f6f6f0]" : "opacity-60 hover:opacity-100"}`}>{x}</button>
                  ))}
                </div>
                {replyError && <p className="text-[13px] font-semibold text-red-600">Please choose where we should reply.</p>}
              </div>
            </div>
            <div className="space-y-2"><Label htmlFor="cf-msg">What do you want to build?</Label>
              <Textarea id="cf-msg" required value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="A website, an app, an ERP system — a few lines is enough..." rows={4} /></div>
            <Button type="submit" variant="lime" size="lg" disabled={status === "sending"} className="w-full sm:w-auto sm:self-start sm:px-10">
              {status === "sending" ? "Sending..." : "Send message"} <ArrowRight />
            </Button>
            {status === "error" && <p className="text-[14px] text-red-600">Could not send. Please email us at <a className="font-bold underline" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>}
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-45">Goes only to our email · No spam · No sharing</p>
          </form>
        )}
      </CardContent>
    </Card>
  );
}

export function Why() {
  const why = [
    ["Smallest useful version first", "You start using it early, then we improve it with you — not a six-month wait for a grand launch."],
    ["Tested where it will be used", "Real phones, real workflows, real staff — checked before launch, not after complaints."],
    ["You talk to the builder", "No sales desk, no ticket queue. The person who built it answers on WhatsApp."],
    ["Shaped to your workflow", "Attendance, fees, billing — in your format, not a template you have to bend around."],
  ];
  return (
    <div>
      <SectionHead index="03" label="Why YS Labs" title={<>A lab, <Serif>not</Serif> an agency.</>} />
      <ol className="border-t-2 border-current/80">
        {why.map(([t, d], i) => (
          <li key={t} className="grid gap-2 border-b border-current/15 py-6 sm:grid-cols-[64px_1fr] sm:gap-6">
            <span className="font-mono text-[13px] font-bold text-[#74ad00]">/{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="text-[18px] font-extrabold tracking-tight">{t}</h3>
              <p className="mt-1.5 max-w-[520px] text-[15px] leading-relaxed opacity-65">{d}</p>
            </div>
          </li>
        ))}
      </ol>
      <Button asChild variant="outline" className="mt-7"><a href={`mailto:${EMAIL}`}><Mail /> {EMAIL}</a></Button>
    </div>
  );
}

export function Insights({ preview = false }: { preview?: boolean }) {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10">
      <SectionHead index="04" label="Insights" title={<>Notes from <Serif>the bench.</Serif></>}
        right={preview ? <Button asChild variant="outline"><a href="/insights">View Insights <ArrowRight /></a></Button> : undefined} />
      <div className="lab-ruled flex flex-wrap items-center justify-between gap-6 border-2 border-dashed border-current/30 px-7 py-10">
        <div>
          <p className="text-[22px] font-extrabold tracking-tight">Coming soon</p>
          <p className="mt-1.5 max-w-[440px] text-[15px] opacity-65">Articles and updates from YS Labs will be published here.</p>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-50">First entry — in progress</span>
      </div>
    </section>
  );
}

function PageHero({ eyebrow, title, desc }: { eyebrow: string; title: React.ReactNode; desc: string }) {
  return (
    <section className="lab-ruled border-b-2 border-current/80">
      <div className="mx-auto max-w-[1400px] px-5 pb-14 pt-10 lg:px-10 lg:pt-14">
        <nav aria-label="Breadcrumb" className="breadcrumb flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] opacity-70">
          <a href="/" className="underline-offset-4 hover:underline">Home</a><span aria-hidden>/</span><span className="font-bold">{eyebrow}</span>
        </nav>
        <h1 className="mt-8 max-w-[900px] text-[clamp(36px,6.5vw,64px)] font-extrabold leading-[1.0] tracking-[-0.035em]">{title}</h1>
        <p className="mt-6 max-w-[620px] text-[16px] leading-relaxed opacity-70">{desc}</p>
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
      <PageHero eyebrow="Services" title={<>End-to-end technology, built around <Serif>how you work.</Serif></>}
        desc="From websites and ERP/CRM systems to AI WhatsApp automation — one team across the technology your business or school depends on." />
      <section className="mx-auto max-w-[1400px] px-5 py-14 lg:px-10">
        <Accordion type="single" collapsible defaultValue="01" className="border-t-2 border-current/80">
          {ALL_SERVICES.map((sv) => (
            <AccordionItem key={sv.title} value={sv.index} className="border-current/20">
              <AccordionTrigger className="items-center py-6 hover:no-underline">
                <span className="flex min-w-0 items-baseline gap-4 sm:gap-7">
                  <span className="font-mono text-[12px] tracking-[0.18em] opacity-45">{sv.index}</span>
                  <span className="text-[clamp(20px,3.6vw,32px)] font-extrabold tracking-[-0.02em]">{sv.title}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-6 pb-3 pl-10 pr-2 sm:pl-[68px] lg:grid-cols-2">
                  <div>
                    <p className="max-w-[560px] text-[15px] leading-relaxed opacity-70">{sv.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-2">{sv.tags.map((t) => <Badge key={t} variant="outline">{t}</Badge>)}</div>
                    <Button asChild variant="lime" className="mt-6"><a href={`/contact?service=${encodeURIComponent(sv.title)}`}>Start with this <ArrowUpRight /></a></Button>
                  </div>
                  <ul className="space-y-0 border-t border-current/15">
                    {(SERVICE_INCLUDES[sv.title] ?? []).map((x) => (
                      <li key={x} className="flex items-start gap-2.5 border-b border-current/15 py-3 text-[14px]"><Check size={16} className="mt-0.5 shrink-0 text-[#74ad00]" />{x}</li>
                    ))}
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section className="bg-[#0b0c0a] text-[#f6f6f0]">
        <div className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/50">Process — four stages</p>
          <h2 className="mt-4 max-w-[640px] text-[clamp(28px,4.5vw,42px)] font-extrabold leading-tight tracking-[-0.02em]">One process, no <Serif>black box.</Serif></h2>
          <ol className="mt-12 grid border-t border-white/20 sm:grid-cols-2 xl:grid-cols-4">
            {PROCESS.map((st) => (
              <li key={st.index} className="border-b border-r border-white/15 p-6 last:border-r-0 sm:p-7">
                <p className="font-mono text-[13px] font-bold text-[#8fce00]">Stage {st.index}</p>
                <h3 className="mt-4 text-[18px] font-extrabold">{st.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/60">{st.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10">
        <SectionHead index="05" label="Who we build for" title={<>Shaped around <Serif>your</Serif> kind of work.</>} />
        <div className="grid border-2 border-current/80 md:grid-cols-3">
          {audiences.map((a, i) => (
            <div key={a.title} className={`p-7 ${i > 0 ? "border-t border-current/20 md:border-l md:border-t-0" : ""}`}>
              <span className="flex h-11 w-11 items-center justify-center bg-[#8fce00] text-[#0b0c0a]"><a.icon size={21} /></span>
              <h3 className="mt-5 text-[18px] font-extrabold">{a.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed opacity-65">{a.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 grid gap-10 lg:grid-cols-[320px_1fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-60">FAQ</p>
            <h2 className="mt-4 text-[32px] font-extrabold leading-tight tracking-[-0.02em]">Questions,<br /><Serif>answered.</Serif></h2>
            <div className="mt-5 flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0b0c0a]"><KavyaAvatar size={44} plain /></span>
              <p className="text-[14px] leading-relaxed opacity-65">Something else? Ask Kavya in the chat, or send the contact form.</p>
            </div>
          </div>
          <Accordion type="single" collapsible className="border-t-2 border-current/80">
            {faqs.map(([q, a]) => (
              <AccordionItem key={q} value={q} className="border-current/20">
                <AccordionTrigger className="text-[16px]">{q}</AccordionTrigger>
                <AccordionContent><p className="max-w-[680px] text-[15px] leading-relaxed opacity-70">{a}</p></AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}

export function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Work" title={<>Live products, <Serif>real</Serif> impact.</>}
        desc="Everything below is built by YS Labs and live right now — open any of them and try it yourself. This is the same care we bring to client work." />
      <section className="mx-auto max-w-[1400px] px-5 py-14 lg:px-10">
        <div className="space-y-16">
          {WORK_CARDS.map((w, i) => (
            <article key={w.name} className={`grid items-center gap-8 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <figure className={`relative border-2 border-current/80 shadow-[10px_10px_0_rgba(11,12,10,0.14)] ${i % 2 ? "rotate-[0.8deg]" : "-rotate-[0.8deg]"}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.img} alt={`${w.name} screenshot`} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
                <span className="absolute left-3 top-3 bg-[#8fce00] px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#0b0c0a]">● Live</span>
              </figure>
              <div className={i % 2 ? "lg:pr-8" : "lg:pl-8"}>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-55">Fig. 0{i + 1} — {w.cat} · {w.metric}</p>
                <h2 className="mt-3 text-[clamp(26px,4vw,38px)] font-extrabold leading-tight tracking-[-0.02em]">{w.name}</h2>
                <p className="mt-3 max-w-[480px] text-[16px] leading-relaxed opacity-70">{w.note} {w.metricLabel}.</p>
                <Button asChild className="mt-7"><a href={w.href}>Open live product <ArrowUpRight /></a></Button>
              </div>
            </article>
          ))}
        </div>
        <Separator className="my-16" />
        <div className="flex flex-wrap items-center justify-between gap-6">
          <h2 className="max-w-[560px] text-[clamp(24px,4vw,36px)] font-extrabold leading-tight tracking-[-0.02em]">Want something like this for <Serif>your</Serif> business?</h2>
          <Button asChild variant="lime" size="lg"><a href="/contact">Start a Project <ArrowRight /></a></Button>
        </div>
      </section>
    </>
  );
}

export function InsightsPage() {
  return (
    <>
      <PageHero eyebrow="Insights" title={<>Notes from <Serif>the bench.</Serif></>}
        desc="Articles and updates from YS Labs will be published here." />
      <section className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10">
        <div className="lab-ruled border-2 border-dashed border-current/30 px-8 py-16 text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#0b0c0a]"><KavyaAvatar size={58} plain /></span>
          <p className="mt-5 text-[24px] font-extrabold tracking-tight">Coming soon</p>
          <p className="mx-auto mt-2 max-w-[420px] text-[15px] leading-relaxed opacity-65">
            We are working on our first articles. Until then, see what we build on the Work page, or talk to Kavya.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Button asChild><a href="/work">See our work <ArrowRight /></a></Button>
            <Button asChild variant="outline"><a href="/contact">Contact us</a></Button>
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  const rows = [
    { icon: Mail, title: "Email", line: EMAIL, href: `mailto:${EMAIL}`, note: "Form messages land here too" },
    { icon: Phone, title: "Call", line: PHONE_DISPLAY, href: PHONE_TEL, note: "Indore, Madhya Pradesh" },
    { icon: MessageCircle, robot: true, title: "WhatsApp — Kavya", line: "+91 98268 75811", href: `${WHATSAPP_URL}?text=${encodeURIComponent("Hi Kavya, I want to know about YS Labs services.")}`, note: "AI assistant, answers 24×7" },
    { icon: MapPin, title: "Based in", line: "Indore, India", href: undefined, note: "Working with businesses & schools" },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Tell us what you&rsquo;re <Serif>building toward.</Serif></>}
        desc="Book a free consultation. We start by understanding how your work runs, then design the technology that moves it forward." />
      <section className="mx-auto grid max-w-[1400px] gap-12 px-5 py-14 [&>*]:min-w-0 lg:grid-cols-[1.2fr_0.8fr] lg:px-10">
        <ContactForm />
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-60">Direct lines</p>
          <ul className="mt-4 border-t-2 border-current/80">
            {rows.map((c) => {
              const inner = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center" style={{ background: "robot" in c && c.robot ? INK : LIME, color: INK }}>
                    {"robot" in c && c.robot ? <KavyaAvatar size={40} plain /> : <c.icon size={19} />}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.18em] opacity-55">{c.title}</span>
                    <span className="block break-words text-[17px] font-extrabold">{c.line}</span>
                    <span className="block text-[13px] opacity-60">{c.note}</span>
                  </span>
                  {c.href && <ArrowUpRight className="ml-auto shrink-0 opacity-40" size={18} />}
                </>
              );
              const cls = "flex items-center gap-4 border-b border-current/15 py-5";
              return <li key={c.title}>{c.href
                ? <a href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className={`${cls} transition hover:pl-1.5`}>{inner}</a>
                : <div className={cls}>{inner}</div>}</li>;
            })}
          </ul>
          <div className="mt-7 flex items-start gap-3 border border-current/20 p-5">
            <Clock3 size={19} className="mt-0.5 shrink-0 text-[#74ad00]" />
            <p className="text-[14px] leading-relaxed opacity-70">
              <b>What happens next?</b> We read your message, reply on your preferred
              contact, and suggest the smallest useful first step — with a clear
              quote before any work starts.
            </p>
          </div>
          <div className="mt-12"><Why /></div>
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
            <a href="/contact" className="keep-dark-text flex items-center gap-2 px-6 py-3.5 shadow-[4px_4px_0_rgba(246,246,240,0.35)] text-[15px] font-bold transition hover:brightness-110" style={{ background: LIME }}>
              Start a Project <ArrowUpRight size={17} />
            </a>
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-[15px] font-semibold transition hover:bg-white/10">
              <Mail size={16} /> {EMAIL}
            </a>
          </div>
        </div>
      </div>
      {/* Link columns */}
      <div className="relative mx-auto grid max-w-[1440px] gap-10 px-5 pb-4 pt-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-[1.6fr_1fr_1fr_1fr_1.2fr] lg:px-10">
        <div>
          <a href="/" aria-label="YS Labs — Learn, Build, Innovate" className="inline-block bg-white px-3 py-2 text-black">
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
          className="bg-clip-text pb-3 text-center font-extrabold leading-[0.95] tracking-[-0.04em] text-transparent"
          style={{
            fontSize: "clamp(72px, 15.5vw, 230px)",
            backgroundImage: `linear-gradient(180deg, rgba(255,255,255,0.32) 0%, ${LIME}88 55%, rgba(143,206,0,0.35) 98%)`,
            marginBottom: "0",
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
      document.body.style.paddingRight = w >= 1280 ? "400px" : "";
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
        className={`kavya-panel fixed inset-0 z-[60] flex flex-col bg-white transition-transform duration-[380ms] ease-[cubic-bezier(.32,.72,.24,1)] sm:inset-y-0 sm:left-auto sm:right-0 sm:w-[min(400px,100vw)] sm:border-l sm:border-neutral-200 ${open ? "translate-x-0" : "pointer-events-none translate-x-full"}`}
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
      <div className={`fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2.5 transition-all duration-[380ms] ease-[cubic-bezier(.32,.72,.24,1)] sm:bottom-6 sm:right-6 ${open ? "max-md:hidden md:right-[380px] lg:right-[420px]" : ""}`}>
        {/* Kavya — animated hovering robot button, hover par wave + naam */}
        <button onClick={() => setOpen(true)} aria-label="Chat with Kavya" title="Chat with Kavya"
          onMouseEnter={() => { if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) setFabHover(true); }} onMouseLeave={() => setFabHover(false)}
          className={`relative flex items-center transition-all duration-300 ${fabHover ? "gap-2" : "gap-0"} ${open ? "pointer-events-none scale-75 opacity-0" : "opacity-100"}`}>
          <span className={`overflow-hidden whitespace-nowrap rounded-full bg-white text-[14px] font-semibold text-neutral-900 shadow-lg ring-1 ring-black/5 transition-all duration-300 ${fabHover ? "max-w-[170px] px-4 py-2 opacity-100" : "max-w-0 px-0 py-2 opacity-0"}`}>
            Chat with Kavya
          </span>
          <KavyaAvatar size={60} excited={fabHover} />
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
