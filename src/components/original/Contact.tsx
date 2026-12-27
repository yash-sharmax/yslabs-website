"use client";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from "@/lib/data";
import { Reveal, SectionHead } from "./Reveal";
import { Logo } from "./Nav";
import { ContactForm } from "@/components/StudioHome";
const CONTACTS=[
{icon:MessageCircle,label:"WhatsApp — Kavya",value:"98268 75811",note:"Chat with Kavya, our AI assistant",href:WHATSAPP_URL,external:true},
{icon:Phone,label:"Call us",value:PHONE_DISPLAY,note:"9 AM – 10 PM",href:PHONE_TEL,external:false},
{icon:Mail,label:"Email",value:EMAIL,note:"We reply within a day",href:`mailto:${EMAIL}`,external:false}];
export default function Contact(){
return(<>
<section id="contact" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
<SectionHead index="06" label="Talk to us" title={<>Let&apos;s build <em className="font-serif font-semibold italic text-lime">yours.</em></>}/>
<Reveal delay={0.1}><p className="mt-5 max-w-xl text-base leading-relaxed text-mute sm:text-lg">Tell us what you&apos;re building toward — a website, an app, or an AI assistant for your business. Send the form and it reaches our inbox directly.</p></Reveal>
<div className="mt-12 grid items-start gap-4 lg:grid-cols-[1.15fr_1fr]">
<Reveal delay={0.1}><div className="orig-form-card rounded-2xl border border-line bg-panel p-6 sm:p-8"><ContactForm/></div></Reveal>
<div className="grid gap-4">
{CONTACTS.map((c,i)=>(<Reveal key={c.label} delay={0.1+i*0.07}>
<a href={c.href} {...(c.external?{target:"_blank",rel:"noopener noreferrer"}:{})} className="group flex h-full items-start gap-4 rounded-2xl border border-line bg-panel p-6 transition-all duration-300 hover:-translate-y-1 hover:border-lime/60">
<span className="grid size-12 shrink-0 place-items-center rounded-xl bg-lime text-ink transition-transform duration-300 group-hover:rotate-6"><c.icon className="size-6" strokeWidth={1.75}/></span>
<span><span className="block font-mono text-[11px] uppercase tracking-[0.22em] text-mute">{c.label}</span>
<span className="mt-1 block break-all font-display text-xl font-bold text-paper">{c.value}</span>
<span className="mt-1 block text-sm text-mute">{c.note}</span></span>
<ArrowUpRight className="ml-auto size-5 shrink-0 text-mute transition-all duration-300 group-hover:text-lime"/></a></Reveal>))}
<Reveal delay={0.3}><div className="rounded-2xl border border-lime/40 bg-lime/[0.06] p-6">
<p className="font-display text-xl font-bold text-paper">What happens next?</p>
<p className="mt-2 text-sm leading-relaxed text-mute">We read every message ourselves and reply with honest next steps — no sales script, no hidden costs.</p></div></Reveal>
</div></div></section>
<footer className="overflow-hidden border-t border-line">
<div className="border-b border-line"><div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between">
<p className="font-display text-3xl font-extrabold leading-tight tracking-tight text-paper sm:text-4xl">Tell us what you&apos;re <em className="font-serif font-semibold italic text-lime">building toward.</em></p>
<div className="flex flex-wrap gap-3">
<a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.15em] text-ink transition-transform duration-300 hover:scale-[1.04]">Start a Project<ArrowUpRight className="size-4"/></a>
<a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-paper transition-colors hover:border-lime hover:text-lime">Chat with Kavya</a>
</div></div></div>
<div className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8">
<div className="grid gap-10 md:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1fr_1fr]">
<div><Logo/>
<p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">Websites, apps &amp; AI tools for real businesses. Built in Indore, supported on WhatsApp.</p>
<p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">Learn • Build • Innovate</p>
<p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">© 2026 YS Labs. All rights reserved. | Indore, India</p></div>
<nav aria-label="Explore"><p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-mute">Explore</p>
<div className="mt-4 grid gap-2.5 text-sm text-paper/80">
<a href="#services" className="hover:text-lime">Services</a><a href="#work" className="hover:text-lime">Our work</a><a href="#process" className="hover:text-lime">Process</a><a href="#about" className="hover:text-lime">About</a><a href="#insights" className="hover:text-lime">Insights</a><a href="#contact" className="hover:text-lime">Contact</a></div></nav>
<nav aria-label="Live products"><p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-mute">Live Products</p>
<div className="mt-4 grid gap-2.5 text-sm text-paper/80">
<a href="/staffmanager/" className="hover:text-lime">Staff Manager</a><a href="/MathMitra" className="hover:text-lime">MathMitra</a><a href="/lifegame" className="hover:text-lime">Life Game</a></div></nav>
<div><p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-mute">Contact</p>
<div className="mt-4 grid gap-2.5 text-sm text-paper/80">
<a href={`mailto:${EMAIL}`} className="break-all hover:text-lime">{EMAIL}</a>
<a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-lime">WhatsApp — Kavya</a>
<a href={PHONE_TEL} className="hover:text-lime">{PHONE_DISPLAY}</a><span>Indore, India</span></div></div>
</div>
<div className="text-outline-soft mt-12 select-none whitespace-nowrap py-2 text-center font-display text-[clamp(3rem,14vw,11rem)] font-extrabold leading-[1.05] tracking-[0.02em]" aria-hidden>YS LABS</div>
</div></footer></>);}
