"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  OrbitArc, YsArrow, YsArrowOut, YsArrowUp, YsBack, YsCheck, YsChat, YsClock,
  YsClose, YsConsole, YsFlow, YsFork, YsLaunch, YsMail, YsMenu, YsPhone, YsPin,
  YsPlus, YsSchool, YsShield, YsStore, YsTrash, YsVerified, YsWeb, YsErp, YsCrm,
  YsApp, YsCode,
} from "@/components/icons";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const LIME = "#8fce00";
const NAVY = "#0a1633";
const INK = NAVY;
const NAV = [["Home", "/"], ["Services", "/services"], ["Work", "/work"], ["Insights", "/insights"], ["Contact", "/contact"]] as const;

function Logo() {
  return <a href="/" aria-label="Knightstark Technologies — Strength, Honor, Excellence" className="min-w-0 flex-1"><YsLogo tagline /></a>;
}

/* Product-console identity: navy, rounded panels, soft depth.
   Deliberately no cream editorial / serif italic / mono index system. */
function SectionHead({ label, title, desc, right }: { label: string; title: React.ReactNode; desc?: string; right?: React.ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-[720px]">
        <Badge variant="outline" className="console-chip"><YsFork size={14} /> {label}</Badge>
        <h2 className="mt-5 text-[clamp(32px,5vw,52px)] font-extrabold leading-[1.04] tracking-[-0.035em]">{title}</h2>
        {desc && <p className="mt-4 max-w-[600px] text-[16px] leading-relaxed opacity-65">{desc}</p>}
      </div>
      {right}
    </div>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="sticky top-3 z-50 px-3 sm:px-5">
      <div className="studio-header mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-2 ys-header-shape border border-white/60 px-3 min-[560px]:gap-3 min-[560px]:px-5 shadow-[0_18px_50px_-24px_rgba(10,22,51,0.45)] sm:px-5">
        <Logo />
        <nav className="ys-nav-track hidden items-center gap-1 bg-[#0a1633]/[0.055] p-1.5 lg:flex" aria-label="Main">
          {NAV.map(([label, href]) => (
            <a key={label} href={href} data-active={pathname === href || undefined}
              className={`ys-nav-item px-4 py-2 text-[14px] font-semibold transition ${pathname === href ? "bg-[#0a1633] text-white shadow-md" : "opacity-65 hover:bg-white hover:opacity-100"}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 min-[560px]:gap-2">
          <ThemeToggle variant="orbit" className="ys-cut-tile border-current/15" />
          <Button asChild variant="lime" className="max-sm:!hidden sm:inline-flex"><a href="/contact">Start a Project <YsArrowOut /></a></Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Menu" className="ys-cut-tile !shadow-none bg-[#0a1633]/[0.06] dark:bg-white/10 lg:hidden"><YsMenu size={20} /></Button>
            </SheetTrigger>
            <SheetContent aria-label="Menu">
              <SheetHeader className="pr-16">
                <YsLogo tagline markClass="h-12 w-12" />
                <SheetTitle className="sr-only">Knightstark Technologies menu</SheetTitle>
                <SheetDescription>Strength • Honor • Excellence</SheetDescription>
              </SheetHeader>
              <nav className="flex flex-col gap-1.5 px-4" aria-label="Mobile">
                {NAV.map(([label, href]) => (
                  <SheetClose asChild key={label}>
                    <a href={href} className={`ys-cut-tile flex items-center justify-between px-4 py-3.5 text-[16px] font-bold ${pathname === href ? "bg-[#0a1633] text-white dark:bg-[#8fce00] dark:text-[#0a1633]" : "hover:bg-[#0a1633]/[0.05] dark:hover:bg-white/10"}`}>
                      {label}{pathname === href && <span className="h-2 w-2 rotate-45 bg-[#8fce00] dark:bg-[#0a1633]" aria-hidden />}
                    </a>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Button asChild variant="lime" size="lg" className="mt-3 w-full"><a href="/contact">Start a Project <YsArrowOut /></a></Button>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

type WorkCard = { name: string; short: string; cat: string; metric: string; metricLabel: string; href: string; kind: "web" | "mobile" | "ai"; img: string; note: string };
const WORK_CARDS: WorkCard[] = [
  { name: "Staff Manager — Attendance & Salary", short: "Staff Manager", cat: "Business tool", metric: "v3.1.1", metricLabel: "PIN lock · Excel export", href: "/staffmanager/", kind: "web", img: "/work/staffmanager.jpg", note: "Daily and monthly pay for staff, without the register." },
  { name: "MathMitra — Formula Library", short: "MathMitra", cat: "Education", metric: "v1.2.4", metricLabel: "Free for students", href: "/MathMitra", kind: "mobile", img: "/work/mathmitra.jpg", note: "Every first-year engineering maths formula, one app." },
  { name: "Life Game — Habit Game", short: "Life Game", cat: "Simulation", metric: "v2.11.7", metricLabel: "XP · Streaks · Levels", href: "/lifegame", kind: "mobile", img: "/work/lifegame.jpg", note: "Everyday habits turned into a game you keep playing." },
];

function ProductConsole() {
  return (
    <div className="relative">
      <OrbitArc className="pointer-events-none absolute -inset-x-10 -top-16 w-[115%] max-w-none text-[#74ad00]/45" />
      <Card className="console-panel ys-cut-panel relative overflow-hidden py-0 shadow-[0_35px_90px_-35px_rgba(10,22,51,0.55)] backdrop-blur">
        <div className="flex items-center justify-between gap-3 px-5 pt-5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="ys-cut-tile flex h-9 w-9 items-center justify-center bg-[#0a1633] text-[#8fce00]"><YsConsole size={19} /></span>
            <div className="leading-tight">
              <p className="text-[14px] font-extrabold">Knightstark Console</p>
              <p className="text-[12px] opacity-55">Live products, one workspace</p>
            </div>
          </div>
          <Badge><span className="h-1.5 w-1.5 rotate-45 bg-[#0a1633]" aria-hidden /> Live</Badge>
        </div>
        <Tabs defaultValue="Staff Manager" className="gap-0 px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
          <TabsList aria-label="Live products" className="console-tabs w-full justify-start overflow-x-auto">
            {WORK_CARDS.map((w) => <TabsTrigger key={w.short} value={w.short} className="console-tab flex-1">{w.short}</TabsTrigger>)}
          </TabsList>
          {WORK_CARDS.map((w) => (
            <TabsContent key={w.short} value={w.short} className="pt-4">
              <a href={w.href} className="ys-cut-panel group block overflow-hidden bg-[#0a1633]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.img} alt={`${w.name} screenshot`} className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]" />
              </a>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
                <div>
                  <p className="text-[16px] font-extrabold">{w.short} <span className="ml-1 text-[12px] font-bold text-[#5f9400]">{w.metric}</span></p>
                  <p className="mt-0.5 text-[13px] opacity-60">{w.note}</p>
                </div>
                <Button asChild size="sm"><a href={w.href}>Open <YsArrowOut /></a></Button>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Card>
      <div className="console-float ys-cut-panel absolute -bottom-9 left-5 flex items-center gap-3 px-4 py-3 shadow-xl sm:-left-5">
        <span className="ys-cut-tile flex h-11 w-11 items-center justify-center bg-[#0a1633]"><KavyaAvatar size={38} plain /></span>
        <div className="leading-tight"><p className="text-[13px] font-extrabold">Kavya is online</p><p className="text-[12px] opacity-60">Answers on web &amp; WhatsApp</p></div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <OrbitArc className="pointer-events-none absolute -left-56 -top-24 w-[640px] text-[#0a1633]/25 dark:text-white/20" />
      <OrbitArc className="pointer-events-none absolute -right-64 top-40 w-[560px] -scale-x-100 text-[#74ad00]/35" />
      <div className="relative mx-auto grid max-w-[1320px] grid-cols-[minmax(0,1fr)] items-center gap-14 px-5 pb-24 pt-12 [&>*]:min-w-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-8 lg:pb-28 lg:pt-16">
        <div>
          <div className="flex items-center gap-3">
            <span className="ys-cut-tile block overflow-hidden bg-black ring-1 ring-black/20 dark:ring-white/25">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/knightstark-mark.png" alt="Knightstark Technologies logo" width={960} height={960} className="block h-12 w-12 object-cover" /></span>
            <Badge variant="outline" className="console-chip"><YsFork size={14} className="text-[#5f9400]" /> Taking new projects in Indore</Badge>
          </div>
          <h1 className="mt-7 text-[clamp(44px,7.5vw,76px)] font-extrabold leading-[0.98] tracking-[-0.045em]">
            Your business,<br />
            <span className="relative inline-block text-[#5f9400]">running on
              <svg viewBox="0 0 300 22" aria-hidden className="absolute -bottom-2 left-0 w-full"><path d="M4 16C80 4 210 2 296 10" fill="none" stroke="#8fce00" strokeWidth="5" strokeLinecap="round" /><circle cx="292" cy="10" r="5" fill="#0a1633" /></svg>
            </span><br />
            better software.
          </h1>
          <p className="mt-7 max-w-[540px] text-[17px] leading-relaxed opacity-65">
            Websites, ERP &amp; CRM systems and AI WhatsApp tools for schools and
            businesses — designed like products, shipped live, and supported by
            the person who built them.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild variant="lime" size="lg"><a href="/work">Explore live products <YsArrowOut /></a></Button>
            <Button asChild variant="outline" size="lg"><a href="/contact">Tell us your problem</a></Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-[13px] font-semibold opacity-70">
            <span className="flex items-center gap-2"><YsVerified size={17} className="text-[#5f9400]" /> 3 products live today</span>
            <span className="flex items-center gap-2"><YsChat size={17} className="text-[#5f9400]" /> Kavya answers 24×7</span>
            <span className="flex items-center gap-2"><YsShield size={17} className="text-[#5f9400]" /> Direct builder support</span>
          </div>
        </div>
        <ProductConsole />
      </div>
    </section>
  );
}

/* Services: selectable product menu + detail panel (not editorial rows) */
export function Services({ preview = false }: { preview?: boolean }) {
  const list = preview ? ALL_SERVICES.slice(0, 4) : ALL_SERVICES;
  const [active, setActive] = useState(list[0]?.title);
  const current = list.find((s) => s.title === active) ?? list[0];
  const SERVICE_GLYPH: Record<string, typeof YsWeb> = {
    "Website Development": YsWeb, "ERP Systems": YsErp, "CRM": YsCrm,
    "Custom Web Applications": YsApp, "Software Development": YsCode,
  };
  const Icon = SERVICE_GLYPH[current.title];
  return (
    <section id="services" className="mx-auto max-w-[1320px] px-5 py-16 lg:px-8 lg:py-20">
      <SectionHead label="What we build" title="Pick a system. We shape it around your work."
        desc="Start with the problem you already feel every day — registers, follow-ups, enquiries — and we turn it into a simple product your team will actually use."
        right={<Button asChild variant="outline"><a href={preview ? "/services" : "/contact"}>{preview ? "All services" : "Start a Project"} <YsArrow /></a></Button>} />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[380px_minmax(0,1fr)]">
        <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0" role="tablist" aria-label="Services">
          {list.map((sv) => {
            const SIcon = SERVICE_GLYPH[sv.title];
            const selected = sv.title === current.title;
            return (
              <button key={sv.title} role="tab" aria-selected={selected} onClick={() => setActive(sv.title)}
                className={`flex min-w-[230px] items-center gap-3.5 ys-cut-panel border px-5 py-4 text-left transition lg:min-w-0 ${selected ? "border-[#0a1633] bg-[#0a1633] text-white shadow-[0_20px_45px_-25px_rgba(10,22,51,0.8)]" : "console-menu border-transparent hover:border-[#0a1633]/15"}`}>
                <span className={`ys-cut-tile flex h-11 w-11 shrink-0 items-center justify-center ${selected ? "bg-[#8fce00] text-[#0a1633] [--ys-icon-accent:#0a1633]" : "bg-[#8fce00]/20 text-[#5f9400]"}`}>{SIcon ? <SIcon size={21} /> : <KavyaAvatar size={36} plain />}</span>
                <span className="text-[15px] font-extrabold leading-snug">{sv.title}</span>
                <YsArrow size={16} className={`ml-auto shrink-0 ${selected ? "opacity-100" : "opacity-30"}`} />
              </button>
            );
          })}
        </div>
        <Card className="console-panel ys-cut-panel relative overflow-hidden py-0">
          <OrbitArc className="pointer-events-none absolute -right-32 -top-20 w-[380px] text-[#74ad00]/30" />
          <CardContent className="relative p-7 sm:p-10">
            <span className="ys-cut-tile flex h-14 w-14 items-center justify-center bg-[#0a1633] text-[#8fce00]">{Icon ? <Icon size={27} /> : <KavyaAvatar size={48} plain />}</span>
            <h3 className="mt-6 max-w-[560px] text-[clamp(26px,4vw,38px)] font-extrabold leading-tight tracking-[-0.03em]">{current.title}</h3>
            <p className="mt-4 max-w-[620px] text-[16px] leading-relaxed opacity-65">{current.desc}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {current.tags.map((t) => <Badge key={t} variant="outline" className="console-chip">{t}</Badge>)}
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild variant="lime" size="lg"><a href={`/contact?service=${encodeURIComponent(current.title)}`}>Start with this <YsArrowOut /></a></Button>
              <p className="text-[13px] font-semibold opacity-55">Free first consultation · Clear quote before work</p>
            </div>
          </CardContent>
        </Card>
      </div>
      {preview && <p className="mt-5 text-[13px] font-semibold opacity-55">Also available: AI chatbots &amp; software development.</p>}
    </section>
  );
}

export function Work({ preview = false }: { preview?: boolean }) {
  const [filter, setFilter] = useState<"all" | WorkCard["kind"]>("all");
  const shown = WORK_CARDS.filter((w) => filter === "all" || w.kind === filter);
  return (
    <section id="work" className="px-3 py-4 sm:px-5">
      <div className="mx-auto max-w-[1320px] ys-cut-mega bg-[#0a1633] px-5 py-16 text-white lg:px-10 lg:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Badge className="!bg-white/10 !text-white"><YsFork size={14} /> Live right now</Badge>
            <h2 className="mt-5 max-w-[640px] text-[clamp(32px,5vw,52px)] font-extrabold leading-[1.04] tracking-[-0.035em]">Products people can open, not promises in a deck.</h2>
          </div>
          <Tabs value={filter} onValueChange={(v) => setFilter(v as typeof filter)}>
            <TabsList aria-label="Filter work" className="console-tabs-dark">
              <TabsTrigger value="all" className="console-tab-dark">All</TabsTrigger>
              <TabsTrigger value="web" className="console-tab-dark">Web</TabsTrigger>
              <TabsTrigger value="mobile" className="console-tab-dark">Mobile</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((w) => (
            <a key={w.name} href={w.href} className="ys-cut-panel group overflow-hidden bg-white/[0.07] ring-1 ring-white/10 transition hover:-translate-y-1.5 hover:bg-white/[0.1]">
              <span className="relative block overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.img} alt={`${w.name} screenshot`} loading="lazy" className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]" />
                <span className="ys-live-tag absolute left-4 top-4 flex items-center gap-1.5 bg-[#8fce00] px-3 py-1 text-[11px] font-extrabold text-[#0a1633]"><span className="h-1.5 w-1.5 rotate-45 bg-[#0a1633]" aria-hidden /> Live</span>
              </span>
              <span className="block p-6">
                <span className="flex items-start justify-between gap-3">
                  <span className="text-[19px] font-extrabold tracking-tight">{w.short}</span>
                  <span className="ys-live-tag bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white/70">{w.metric}</span>
                </span>
                <span className="mt-2 block text-[14px] leading-relaxed text-white/60">{w.note}</span>
                <span className="mt-5 flex items-center justify-between text-[13px] font-bold">
                  <span className="text-white/50">{w.cat} · {w.metricLabel}</span>
                  <span className="flex items-center gap-1 text-[#a6e813]">Open <YsArrowOut size={15} /></span>
                </span>
              </span>
            </a>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[15px] text-white/60">The same care goes into every client build.</p>
          <Button asChild variant="lime"><a href={preview ? "/work" : "/contact"}>{preview ? "Full work page" : "Start a Project"} <YsArrowOut /></a></Button>
        </div>
      </div>
    </section>
  );
}

/* Main site form knightstarktechnologies@gmail.com par jata hai (nayi
   Web3Forms key, 1 Jan 2027). Backup variant purani key par hi hai.
   Env override jaan-bujh kar nahi hai — purani key override se test
   purani inbox me gaya tha, ab key sirf variant se decide hogi. */
const WEB3FORMS_KEY =
  process.env.NEXT_PUBLIC_UI_VARIANT === "backup"
    ? "c92d43c6-b677-4d67-b8e4-6f83c9444d3d"
    : "1dcb121a-86de-4559-b469-8199cba6594b";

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
          subject: `New enquiry — Knightstark Technologies website${service ? ` (${service})` : ""}`,
          from_name: "Knightstark Technologies Website",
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
  const optional = <span className="font-medium normal-case tracking-normal opacity-50">(optional)</span>;
  return (
    <Card className="console-panel ys-cut-panel relative overflow-hidden py-0">
      <OrbitArc className="pointer-events-none absolute -right-36 -top-16 w-[340px] text-[#0a1633]/20 dark:text-white/15" />
      <CardContent className="relative p-6 sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Badge variant="outline" className="console-chip"><YsFlow size={14} /> New enquiry</Badge>
          <Badge>Free consultation</Badge>
        </div>
        <h2 className="mt-5 text-[clamp(27px,4vw,38px)] font-extrabold leading-tight tracking-[-0.03em]">
          Tell us the problem.<br />We&rsquo;ll reply with a plan.
        </h2>
        {status === "success" ? (
          <div className="console-soft ys-cut-panel mt-8 px-6 py-10 text-center">
            <span className="ys-cut-tile mx-auto flex h-14 w-14 items-center justify-center bg-[#8fce00] text-[#0a1633] [--ys-icon-accent:#0a1633]"><YsCheck size={27} strokeWidth={2.6} /></span>
            <p className="mt-4 text-[19px] font-extrabold">Message sent</p>
            <p className="mt-1 text-[14px] opacity-65">Thank you{name ? `, ${name.split(" ")[0]}` : ""}. We will reply on your {preferred.toLowerCase()}.</p>
            <Button variant="outline" className="mt-6" onClick={() => { setStatus("idle"); setIdea(""); }}>Send another message</Button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-8 flex flex-col gap-5">
            <div className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2">
              <div className="space-y-2"><Label htmlFor="cf-name">Your name</Label>
                <Input id="cf-name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Rahul Sharma" /></div>
              <div className="space-y-2"><Label htmlFor="cf-email">Your email</Label>
                <Input id="cf-email" required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></div>
              <div className="space-y-2"><Label htmlFor="cf-phone">Phone / WhatsApp <span aria-hidden className="text-[#5f9400]">*</span></Label>
                <Input id="cf-phone" required pattern="[0-9+()\-\s]{10,16}" title="Enter a valid phone / WhatsApp number" type="tel" autoComplete="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 ..." /></div>
              <div className="space-y-2"><Label htmlFor="cf-org">Business / school {optional}</Label>
                <Input id="cf-org" autoComplete="organization" value={org} onChange={(e) => setOrg(e.target.value)} placeholder="e.g. ABC School, Indore" /></div>
              <div className="space-y-2"><Label htmlFor="cf-service">What do you need? {optional}</Label>
                <Select value={service || "not-sure"} onValueChange={(v) => setService(v === "not-sure" ? "" : v)}>
                  <SelectTrigger id="cf-service" aria-label="What do you need?"><SelectValue placeholder="Not sure yet" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="not-sure">Not sure yet</SelectItem>
                    {ALL_SERVICES.map((sv) => <SelectItem key={sv.title} value={sv.title}>{sv.title}</SelectItem>)}
                    <SelectItem value="Something else">Something else</SelectItem>
                  </SelectContent>
                </Select></div>
              <div className="space-y-2"><Label htmlFor="cf-budget">Budget range {optional}</Label>
                <Select value={budget || "not-say"} onValueChange={(v) => setBudget(v === "not-say" ? "" : v)}>
                  <SelectTrigger id="cf-budget" aria-label="Budget range"><SelectValue placeholder="Prefer not to say" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="not-say">Prefer not to say</SelectItem>
                    <SelectItem value="Under ₹10,000">Under ₹10,000</SelectItem>
                    <SelectItem value="₹10,000 – ₹25,000">₹10,000 – ₹25,000</SelectItem>
                    <SelectItem value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</SelectItem>
                    <SelectItem value="₹50,000+">₹50,000+</SelectItem>
                  </SelectContent>
                </Select></div>
              <div className="space-y-2"><Label htmlFor="cf-timeline">When do you need it? {optional}</Label>
                <Select value={timeline || "no-date"} onValueChange={(v) => setTimeline(v === "no-date" ? "" : v)}>
                  <SelectTrigger id="cf-timeline" aria-label="When do you need it?"><SelectValue placeholder="No fixed date" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="no-date">No fixed date</SelectItem>
                    <SelectItem value="As soon as possible">As soon as possible</SelectItem>
                    <SelectItem value="Within a month">Within a month</SelectItem>
                    <SelectItem value="1–3 months">1–3 months</SelectItem>
                    <SelectItem value="Just exploring">Just exploring</SelectItem>
                  </SelectContent>
                </Select></div>
              <div className="space-y-2">
                <Label>Reply on <span aria-hidden className="text-[#5f9400]">*</span></Label>
                <RadioGroup id="cf-reply" value={preferred} onValueChange={(x) => { setPreferred(x); setReplyError(false); }}
                  aria-label="Preferred contact" aria-required="true" aria-invalid={replyError}
                  className={`console-segment !flex gap-1 p-1 outline-none ${replyError ? "ring-[3px] ring-red-500/30" : ""}`}>
                  {["Email", "WhatsApp", "Call"].map((x) => (
                    <Label key={x} htmlFor={`cf-reply-${x}`} className={`flex flex-1 cursor-pointer items-center justify-center gap-1.5 py-2.5 !text-[13px] font-extrabold transition ${preferred === x ? "bg-[#0a1633] text-white shadow dark:bg-[#8fce00] dark:text-[#0a1633]" : "opacity-55 hover:opacity-100"}`} style={{ borderRadius: "11px 4px 11px 11px" }}>
                      <RadioGroupItem id={`cf-reply-${x}`} value={x} className="sr-only" />{x}
                    </Label>
                  ))}
                </RadioGroup>
                {replyError && <p className="text-[13px] font-semibold text-red-600">Please choose where we should reply.</p>}
              </div>
            </div>
            <div className="space-y-2"><Label htmlFor="cf-msg">What do you want to build?</Label>
              <Textarea id="cf-msg" required value={idea} onChange={(e) => setIdea(e.target.value)} placeholder="A website, an app, an ERP system — a few lines is enough..." rows={4} /></div>
            <Button type="submit" variant="lime" size="lg" disabled={status === "sending"} className="w-full sm:w-auto sm:self-start sm:px-10">
              {status === "sending" ? "Sending..." : "Send message"} <YsArrow />
            </Button>
            {status === "error" && <p className="text-[14px] text-red-600">Could not send. Please email us at <a className="font-bold underline" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>}
            <p className="text-[12px] font-semibold opacity-45">Goes only to our email · No spam · No sharing</p>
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
    <div className="ys-cut-panel relative overflow-hidden bg-[#0a1633] p-7 text-white sm:p-9">
      <OrbitArc className="pointer-events-none absolute -right-36 -top-14 w-[360px] text-[#8fce00]/40" />
      <div className="relative">
        <Badge className="!bg-white/10 !text-white"><YsShield size={14} /> Why Knightstark Technologies</Badge>
        <h2 className="mt-5 text-[clamp(28px,4vw,40px)] font-extrabold leading-tight tracking-[-0.03em]">A product team, not an agency desk.</h2>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
          {why.map(([t, d]) => (
            <div key={t} className="ys-cut-panel bg-white/[0.07] p-5 ring-1 ring-white/10">
              <YsCheck size={19} className="text-[#a6e813]" />
              <h3 className="mt-3 text-[16px] font-extrabold">{t}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">{d}</p>
            </div>
          ))}
        </div>
        <Button asChild variant="lime" className="mt-7"><a href={`mailto:${EMAIL}`}><YsMail /> {EMAIL}</a></Button>
      </div>
    </div>
  );
}

export function Insights({ preview = false }: { preview?: boolean }) {
  return (
    <section className="mx-auto max-w-[1320px] px-5 py-16 lg:px-8">
      <SectionHead label="Insights" title="Notes from inside the build."
        right={preview ? <Button asChild variant="outline"><a href="/insights">View Insights <YsArrow /></a></Button> : undefined} />
      <div className="console-panel ys-cut-panel flex flex-wrap items-center justify-between gap-6 px-7 py-10 sm:px-10">
        <div className="flex items-center gap-5">
          <span className="ys-cut-panel hidden h-16 w-16 shrink-0 items-center justify-center bg-[#0a1633] sm:flex"><KavyaAvatar size={54} plain /></span>
          <div>
            <p className="text-[23px] font-extrabold tracking-tight">Coming soon</p>
            <p className="mt-1.5 max-w-[460px] text-[15px] opacity-65">Articles and updates from Knightstark Technologies will be published here.</p>
          </div>
        </div>
        <Badge variant="outline" className="console-chip">First article in progress</Badge>
      </div>
    </section>
  );
}

function PageHero({ eyebrow, title, desc }: { eyebrow: string; title: React.ReactNode; desc: string }) {
  return (
    <section className="px-3 pt-4 sm:px-5">
      <div className="relative mx-auto max-w-[1320px] overflow-hidden ys-cut-mega bg-[#0a1633] px-6 py-14 text-white sm:px-10 lg:px-14 lg:py-16">
        <OrbitArc className="pointer-events-none absolute -right-40 -top-24 w-[560px] text-[#8fce00]/35" />
        <YsFork size={190} strokeWidth={0.7} className="pointer-events-none absolute -bottom-16 right-8 text-white/10 [--ys-icon-accent:rgba(143,206,0,0.35)]" />
        <div className="relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] font-semibold text-white/55">
            <a href="/" className="hover:text-white">Home</a><span aria-hidden className="font-extrabold text-[#8fce00]">/</span><span className="text-[#a6e813]">{eyebrow}</span>
          </nav>
          <h1 className="mt-8 max-w-[900px] text-[clamp(38px,6.5vw,66px)] font-extrabold leading-[1.0] tracking-[-0.04em]">{title}</h1>
          <p className="mt-6 max-w-[620px] text-[16px] leading-relaxed text-white/65">{desc}</p>
        </div>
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
    { icon: YsSchool, title: "Schools & institutes", desc: "Websites, fee and attendance systems, and enquiry handling for schools and coaching institutes." },
    { icon: YsStore, title: "Local businesses", desc: "Websites, billing, staff and customer systems for shops, clinics, agencies and service businesses." },
    { icon: YsLaunch, title: "Startups & creators", desc: "MVPs and tools built fast — the smallest useful version first, then improved with real users." },
  ];
  const faqs = [
    ["How much does it cost?", "It depends on what you need. Tell us on the contact form or WhatsApp — the first consultation is free, and we quote before any work starts. No hidden charges."],
    ["How long does it take?", "We build the smallest useful version first, so you start using it early, then we improve it with you step by step."],
    ["I already have a website / system. Can you improve it?", "Yes. We can look at what you have, fix what is slow or broken, and add what is missing — you do not always need to start from zero."],
    ["What support do I get after launch?", "Setup and training are included. After that, you talk directly to the person who built it on WhatsApp — not a sales desk."],
  ];
  return (
    <>
      <PageHero eyebrow="Services" title="End-to-end technology, built around how you work."
        desc="From websites and ERP/CRM systems to AI WhatsApp automation — one team across the technology your business or school depends on." />
      <Services />
      <section className="mx-auto max-w-[1320px] px-5 pb-16 lg:px-8">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2 xl:grid-cols-3">
          {ALL_SERVICES.map((sv) => (
            <Card key={sv.title} className="console-panel ys-cut-panel py-0">
              <CardContent className="p-6">
                <p className="text-[15px] font-extrabold">{sv.title} includes</p>
                <ul className="mt-4 space-y-2.5">
                  {(SERVICE_INCLUDES[sv.title] ?? []).map((x) => (
                    <li key={x} className="flex items-start gap-2.5 text-[14px] leading-relaxed opacity-75"><YsCheck size={17} className="mt-0.5 shrink-0 text-[#5f9400]" />{x}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <section className="px-3 sm:px-5">
        <div className="mx-auto max-w-[1320px] ys-cut-mega bg-[#0a1633] px-6 py-16 text-white lg:px-8">
          <Badge className="!bg-white/10 !text-white"><YsFlow size={14} /> Our process</Badge>
          <h2 className="mt-5 max-w-[640px] text-[clamp(30px,4.5vw,46px)] font-extrabold leading-tight tracking-[-0.03em]">Four clear stages. No black box.</h2>
          <ol className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {PROCESS.map((st, i) => (
              <li key={st.index} className="ys-cut-panel bg-white/[0.07] p-6 ring-1 ring-white/10">
                <span className="ys-cut-tile flex h-10 w-10 items-center justify-center bg-[#8fce00] text-[15px] font-extrabold text-[#0a1633]">{i + 1}</span>
                <h3 className="mt-5 text-[18px] font-extrabold">{st.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/60">{st.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="mx-auto max-w-[1320px] px-5 py-16 lg:px-8">
        <SectionHead label="Who we build for" title="Shaped around your kind of work." />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3">
          {audiences.map((a) => (
            <Card key={a.title} className="console-panel ys-cut-panel py-0">
              <CardContent className="p-7">
                <span className="ys-cut-tile flex h-12 w-12 items-center justify-center bg-[#8fce00]/25 text-[#5f9400]"><a.icon size={22} /></span>
                <h3 className="mt-5 text-[18px] font-extrabold">{a.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed opacity-65">{a.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">
          <div>
            <Badge variant="outline" className="console-chip">FAQ</Badge>
            <h2 className="mt-5 text-[34px] font-extrabold leading-tight tracking-[-0.03em]">Questions, answered.</h2>
            <div className="mt-5 flex items-center gap-3">
              <span className="ys-cut-tile flex h-12 w-12 shrink-0 items-center justify-center bg-[#0a1633]"><KavyaAvatar size={44} plain /></span>
              <p className="text-[14px] leading-relaxed opacity-65">Something else? Ask Kavya in the chat, or send the contact form.</p>
            </div>
          </div>
          <Card className="console-panel ys-cut-panel px-6 py-2 sm:px-8">
            <Accordion type="single" collapsible>
              {faqs.map(([q, a]) => (
                <AccordionItem key={q} value={q} className="border-current/10 last:border-b-0">
                  <AccordionTrigger className="text-[16px]">{q}</AccordionTrigger>
                  <AccordionContent><p className="max-w-[680px] text-[15px] leading-relaxed opacity-70">{a}</p></AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </div>
      </section>
    </>
  );
}

export function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Work" title="Live products, real impact."
        desc="Everything below is built by Knightstark Technologies and live right now — open any of them and try it yourself. This is the same care we bring to client work." />
      <section className="mx-auto max-w-[1320px] px-5 py-14 lg:px-8">
        <div className="space-y-5">
          {WORK_CARDS.map((w, i) => (
            <article key={w.name} className={`console-panel ys-cut-panel grid items-center gap-8 overflow-hidden p-5 sm:p-7 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <figure className="ys-cut-panel relative overflow-hidden bg-[#0a1633]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.img} alt={`${w.name} screenshot`} loading="lazy" className="aspect-[16/10] w-full object-cover object-top" />
                <span className="ys-live-tag absolute left-4 top-4 flex items-center gap-1.5 bg-[#8fce00] px-3 py-1 text-[11px] font-extrabold text-[#0a1633]"><span className="h-1.5 w-1.5 rotate-45 bg-[#0a1633]" aria-hidden /> Live</span>
              </figure>
              <div className="px-2 pb-3 lg:px-6">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="console-chip">{w.cat}</Badge>
                  <Badge variant="outline" className="console-chip">{w.metric}</Badge>
                </div>
                <h2 className="mt-5 text-[clamp(27px,4vw,40px)] font-extrabold leading-tight tracking-[-0.03em]">{w.name}</h2>
                <p className="mt-3 max-w-[480px] text-[16px] leading-relaxed opacity-65">{w.note} {w.metricLabel}.</p>
                <Button asChild variant="lime" size="lg" className="mt-7"><a href={w.href}>Open live product <YsArrowOut /></a></Button>
              </div>
            </article>
          ))}
        </div>
        <Separator className="my-14 opacity-40" />
        <div className="flex flex-wrap items-center justify-between gap-6">
          <h2 className="max-w-[560px] text-[clamp(26px,4vw,38px)] font-extrabold leading-tight tracking-[-0.03em]">Want something like this for your business?</h2>
          <Button asChild variant="lime" size="lg"><a href="/contact">Start a Project <YsArrow /></a></Button>
        </div>
      </section>
    </>
  );
}

export function InsightsPage() {
  return (
    <>
      <PageHero eyebrow="Insights" title="Notes from inside the build."
        desc="Articles and updates from Knightstark Technologies will be published here." />
      <section className="mx-auto max-w-[1320px] px-5 py-16 lg:px-8">
        <div className="console-panel ys-cut-panel px-8 py-16 text-center">
          <span className="ys-cut-panel mx-auto flex h-20 w-20 items-center justify-center bg-[#0a1633]"><KavyaAvatar size={68} plain /></span>
          <p className="mt-6 text-[26px] font-extrabold tracking-tight">Coming soon</p>
          <p className="mx-auto mt-2 max-w-[440px] text-[15px] leading-relaxed opacity-65">
            We are working on our first articles. Until then, see what we build on the Work page, or talk to Kavya.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="lime"><a href="/work">See our work <YsArrow /></a></Button>
            <Button asChild variant="outline"><a href="/contact">Contact us</a></Button>
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  const rows = [
    { icon: YsMail, title: "Email", line: EMAIL, href: `mailto:${EMAIL}`, note: "We reply within a day" },
    { icon: YsPhone, title: "Call", line: PHONE_DISPLAY, href: PHONE_TEL, note: "Indore, Madhya Pradesh" },
    { icon: YsChat, robot: true, title: "WhatsApp — Kavya", line: "+91 98268 75811", href: `${WHATSAPP_URL}?text=${encodeURIComponent("Hi Kavya, I want to know about Knightstark Technologies services.")}`, note: "AI assistant, answers 24×7" },
    { icon: YsPin, title: "Based in", line: "Indore, India", href: undefined, note: "Working with businesses & schools" },
  ];
  return (
    <>
      <PageHero eyebrow="Contact" title="Tell us what you're building toward."
        desc="Book a free consultation. We start by understanding how your work runs, then design the technology that moves it forward." />
      <section className="mx-auto grid max-w-[1320px] grid-cols-[minmax(0,1fr)] gap-8 px-5 py-14 [&>*]:min-w-0 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:px-8">
        <ContactForm />
        <div>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {rows.map((c) => {
              const inner = (
                <>
                  <span className="ys-cut-tile flex h-11 w-11 shrink-0 items-center justify-center" style={{ background: "robot" in c && c.robot ? NAVY : "rgba(143,206,0,0.28)", color: "#0a1633" }}>
                    {"robot" in c && c.robot ? <KavyaAvatar size={40} plain /> : <c.icon size={19} />}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12px] font-bold opacity-50">{c.title}</span>
                    <span className="block break-words text-[16px] font-extrabold">{c.line}</span>
                    <span className="block text-[13px] opacity-55">{c.note}</span>
                  </span>
                  {c.href && <YsArrowOut className="ml-auto shrink-0 opacity-35" size={18} />}
                </>
              );
              const cls = "console-panel flex items-center gap-4 rounded-[24px] px-5 py-4";
              return c.href
                ? <a key={c.title} href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className={`${cls} transition hover:-translate-y-0.5`}>{inner}</a>
                : <div key={c.title} className={cls}>{inner}</div>;
            })}
          </div>
          <div className="console-soft ys-cut-panel mt-4 flex items-start gap-3 p-5">
            <YsClock size={20} className="mt-0.5 shrink-0 text-[#5f9400]" />
            <p className="text-[14px] leading-relaxed opacity-75">
              <b>What happens next?</b> We read your message, reply on your preferred
              contact, and suggest the smallest useful first step — with a clear
              quote before any work starts.
            </p>
          </div>
          <div className="mt-6"><Why /></div>
        </div>
      </section>
    </>
  );
}

export function Footer() {
  const col = "text-[13px] font-extrabold text-white/45";
  const link = "text-[14px] font-medium text-white/65 transition hover:text-white";
  return (
    <footer className="px-3 pb-3 pt-4 text-white sm:px-5 sm:pb-5">
      <div className="relative mx-auto max-w-[1320px] overflow-hidden ys-cut-mega bg-[#0a1633]">
        <OrbitArc className="pointer-events-none absolute -top-28 left-1/2 w-[760px] max-w-none -translate-x-1/2 text-[#8fce00]/30" />
        <div className="relative mx-5 mt-6 flex flex-wrap items-center justify-between gap-6 ys-cut-panel bg-white/[0.07] px-7 py-9 ring-1 ring-white/10 lg:mx-10">
          <div className="max-w-[560px]">
            <h2 className="text-[30px] font-extrabold leading-tight tracking-[-0.03em] sm:text-[36px]">Tell us what you&rsquo;re building toward.</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-white/60">We start by understanding how your work runs, then build the technology that moves it forward.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="lime" size="lg"><a href="/contact">Start a Project <YsArrowOut /></a></Button>
            <a href={`mailto:${EMAIL}`} className="ys-cut-btn flex items-center gap-2 border border-white/25 px-6 py-3.5 text-[15px] font-semibold transition hover:bg-white/10">
              <YsMail size={17} /> {EMAIL}
            </a>
          </div>
        </div>
        <div className="relative grid grid-cols-[minmax(0,1fr)] gap-10 px-7 pb-10 pt-12 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-[1.6fr_1fr_1fr_1fr_1.2fr] lg:px-8">
          <div>
            <a href="/" aria-label="Knightstark Technologies — Strength, Honor, Excellence" className="inline-block">
              <YsLogo dark tagline markClass="h-14 w-14" />
            </a>
            <p className="mt-5 max-w-[280px] text-[14px] leading-relaxed text-white/60">Websites, apps &amp; AI tools for real businesses and schools.</p>
            <p className="mt-3 flex items-center gap-2 text-[13px] font-bold" style={{ color: LIME }}>
              Strength <span className="text-white/40">•</span> Honor <span className="text-white/40">•</span> Excellence
            </p>
            <p className="mt-6 text-[13px] text-white/45">© 2027 Knightstark Technologies. All rights reserved.<span className="mx-2 text-white/25">|</span>Indore, India</p>
          </div>
          <nav aria-label="Services">
            <h3 className={col}>Services</h3>
            <ul className="mt-4 space-y-2.5">{ALL_SERVICES.map((sv) => <li key={sv.title}><a className={link} href="/services">{sv.title}</a></li>)}</ul>
          </nav>
          <nav aria-label="Explore">
            <h3 className={col}>Explore</h3>
            <ul className="mt-4 space-y-2.5">{NAV.map(([label, href]) => <li key={label}><a className={link} href={href}>{label}</a></li>)}</ul>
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
              <li className="text-[14px] leading-relaxed text-white/65">Indore, Madhya Pradesh, India</li>
            </ul>
          </div>
        </div>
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
  text: "Hello! I'm Kavya, the AI assistant at Knightstark Technologies. How can I help you today?",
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
            <YsBack size={22} strokeWidth={2.4} />
          </button>
          <button onClick={clearChat} aria-label="Clear chat history" title="Clear chat"
            className="absolute left-3 top-3.5 hidden h-8 w-8 items-center justify-center rounded-full bg-[#e9e9eb] text-neutral-500 transition hover:text-neutral-800 md:flex">
            <YsTrash size={15} />
          </button>
          <div className="flex flex-col items-center">
            <span className="flex h-[60px] w-[60px] items-center justify-center rounded-full" style={{ background: INK }}><KavyaAvatar size={56} /></span>
            <p className="mt-1 text-[13px] font-semibold leading-tight text-neutral-900">Kavya</p>
            <p className="text-[11px] leading-tight text-neutral-400">Knightstark Technologies AI Assistant · <span className="text-[#30d158]">Online</span></p>
          </div>
          <button onClick={clearChat} aria-label="Clear chat history" title="Clear chat"
            className="absolute right-12 top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#e9e9eb] text-neutral-500 transition active:opacity-60 md:hidden">
            <YsTrash size={15} />
          </button>
          <button onClick={() => setOpen(false)} aria-label="Close chat"
            className="absolute right-3 top-3.5 hidden h-8 w-8 items-center justify-center rounded-full bg-[#e9e9eb] text-neutral-500 transition hover:text-neutral-900 md:flex">
            <YsClose size={16} strokeWidth={2.6} />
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
              <YsPlus size={19} strokeWidth={2.4} />
            </button>
            <div className="relative min-w-0 flex-1">
              <input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") send(); }}
                placeholder="Message Kavya" aria-label="Message Kavya"
                className="w-full rounded-full border border-neutral-300 bg-white py-[9px] pl-4 pr-11 text-[15px] text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-[#007aff]/60" />
              <button onClick={() => send()} disabled={busy || !input.trim()} aria-label="Send message"
                className={`absolute right-1 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#007aff] text-white transition-all duration-200 ${input.trim() && !busy ? "scale-100 opacity-100" : "pointer-events-none scale-50 opacity-0"}`}>
                <YsArrowUp size={17} strokeWidth={3} />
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
          <span className={`ys-cut-panel overflow-hidden whitespace-nowrap bg-white text-[14px] font-semibold text-neutral-900 shadow-lg ring-1 ring-black/5 transition-all duration-300 ${fabHover ? "max-w-[170px] px-4 py-2 opacity-100" : "max-w-0 px-0 py-2 opacity-0"}`}>
            Chat with Kavya
          </span>
          <KavyaAvatar size={60} excited={fabHover} />
        </button>
        {/* WhatsApp — alag button, seedha WhatsApp bot par redirect */}
        <a href={`${WHATSAPP_URL}?text=${encodeURIComponent("Hi Kavya, I want to know about Knightstark Technologies services.")}`}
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
      <section className="mx-auto grid max-w-[1320px] grid-cols-[minmax(0,1fr)] gap-8 px-5 py-16 [&>*]:min-w-0 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-8">
        <ContactForm />
        <Why />
      </section>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
