"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import { WHATSAPP_URL } from "@/lib/data";

const LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-2.5">
      <span className="relative grid place-items-center">
        <span
          aria-hidden
          className="absolute inset-0 scale-150 rounded-full bg-s-violet/40 blur-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <Image
          src="/ys-mark.png"
          alt="YS Labs logo"
          width={33}
          height={36}
          className="relative h-9 w-auto transition-transform duration-300 group-hover:rotate-6"
          priority
        />
      </span>
      <span className="font-display text-xl font-extrabold tracking-tight text-paper">
        YS&nbsp;LABS
      </span>
    </a>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Scroll-spy: highlight the nav link for the section in view. */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    LINKS.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* Near the top (hero) no section is active — clear the highlight. */
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 200) setActive("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /**
   * Deterministic anchor jumps. The native hash jump + CSS smooth scroll
   * is unreliable on this page: the Capabilities accordion changes height
   * as it auto-advances, so a jump computed mid-scroll lands short or
   * doesn't move at all on the first click. So: prevent the native jump,
   * smooth-scroll in JS (scroll-margin-top clears the fixed nav), and one
   * corrective pass after the layout settles if we drifted off target.
   */
  function handleNavClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    e.preventDefault();
    setOpen(false);
    history.replaceState(null, "", href);
    const el = document.querySelector(href);
    if (!el) return;
    const go = () =>
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    go();
    window.setTimeout(() => {
      const top = el.getBoundingClientRect().top;
      if (Math.abs(top - 96) > 48) go();
    }, 750);
  }

  /* Mobile menu: Escape closes it, and the page behind it can't scroll. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open ]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-line bg-ink/85 shadow-[0_8px_32px_rgb(0_0_0/0.55)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {LINKS.map((l) => {
            const isActive = active === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => handleNavClick(e, l.href)}
                aria-current={isActive ? "true" : undefined}
                className={`group relative font-mono text-[11px] uppercase tracking-[0.22em] transition-colors hover:text-paper ${
                  isActive ? "text-paper" : "text-mute"
                }`}
              >
                {l.label}
                <span
                  className={`absolute -bottom-1 left-0 h-[2px] bg-gradient-s transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="/store"
            className="hidden items-center gap-1.5 rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-paper transition-colors hover:border-accent hover:text-accent sm:flex"
          >
            YS Store
            <ArrowUpRight className="size-3.5" />
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-transform duration-300 hover:scale-[1.04] sm:flex"
          >
            Chat on WhatsApp
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full border border-line text-paper lg:hidden"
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
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-line bg-ink/95 backdrop-blur-md lg:hidden"
            aria-label="Mobile"
          >
            <div className="space-y-1 px-5 py-4">
              {LINKS.map((l, i) => {
                const isActive = active === l.href;
                return (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={(e) => handleNavClick(e, l.href)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.05 + i * 0.05 }}
                    className="flex items-baseline gap-3 py-2.5 font-display text-2xl font-bold text-paper"
                  >
                    <span className="font-mono text-[11px] tracking-[0.2em] text-accent">
                      0{i + 1}
                    </span>
                    {l.label}
                    {isActive && (
                      <span className="ml-auto size-2 rounded-full bg-gradient-s" />
                    )}
                  </motion.a>
                );
              })}
              <motion.a
                href="/store"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
                className="mt-2 flex items-center justify-center gap-2 rounded-full border border-line py-3 font-mono text-xs uppercase tracking-[0.18em] text-paper"
              >
                YS Store
                <ArrowUpRight className="size-4" />
              </motion.a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-accent py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink"
              >
                Chat on WhatsApp
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
