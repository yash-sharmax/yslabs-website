"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_CTA_LABEL, NAV_LINKS, WHATSAPP_URL } from "@/lib/content";
import { LogoMark } from "./LogoIntro";
import Magnetic from "./Magnetic";

export function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-3" aria-label="YS Labs — home">
      <LogoMark interactive className="h-10 w-auto transition-transform duration-300 group-hover:scale-[1.06]" />
      <span className="font-sans text-lg font-semibold tracking-[0.32em] text-paper transition-colors duration-300 group-hover:text-violet-bright">
        YS&nbsp;LABS
      </span>
    </a>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative py-1 text-[15px] font-medium text-paper/90 transition-all duration-300 hover:-translate-y-px hover:text-violet-bright"
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 h-[2px] w-0 rounded-full bg-gradient-to-r from-violet to-indigo shadow-[0_0_12px_rgba(139,92,246,0.8)] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Magnetic strength={0.4} className="hidden sm:block">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine group inline-flex items-center gap-2 rounded-full border border-violet/70 bg-violet/[0.08] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-paper shadow-[0_0_24px_rgba(139,92,246,0.25)] transition-all duration-300 hover:border-violet hover:bg-violet/20 hover:shadow-[0_0_36px_rgba(139,92,246,0.5)]"
            >
              {NAV_CTA_LABEL}
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Magnetic>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full border border-line text-paper transition-colors hover:border-violet/60 hover:text-violet-bright lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-line bg-ink/95 backdrop-blur-md lg:hidden"
            aria-label="Mobile"
          >
            <div className="space-y-1 px-5 py-5">
              {NAV_LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + i * 0.06, duration: 0.35 }}
                  className="block py-2.5 font-display text-4xl uppercase text-paper transition-colors hover:text-violet-bright"
                >
                  {l.label}
                </motion.a>
              ))}
              <motion.a
                href="/store"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.28, duration: 0.35 }}
                className="block py-2.5 font-display text-4xl uppercase text-paper/70 transition-colors hover:text-violet-bright"
              >
                YS Store
              </motion.a>
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34, duration: 0.35 }}
                className="btn-shine mt-4 flex items-center justify-center gap-2 rounded-full border border-violet/70 bg-violet/[0.12] py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-paper"
              >
                {NAV_CTA_LABEL}
                <ArrowUpRight className="size-4" />
              </motion.a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
