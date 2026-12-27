"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { usePathname } from "next/navigation";

/* Main site se match: wahi 5 tabs, wahi pages, active highlight */
const LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export function Logo() {
  return (
    <a href="/" aria-label="YS Labs — Home" className="group flex items-center gap-2.5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/ys-logo-mark.png" alt="YS Labs" className="size-9 object-contain" />
      <span className="font-display text-xl font-extrabold tracking-tight text-paper">
        YS&nbsp;LABS
      </span>
    </a>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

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

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              className={`group relative font-mono text-[11px] uppercase tracking-[0.22em] transition-colors hover:text-paper ${pathname === l.href ? "text-lime" : "text-mute"}`}
            >
              {l.label}
              <span className={`absolute -bottom-1 left-0 h-px bg-lime transition-all duration-300 group-hover:w-full ${pathname === l.href ? "w-full" : "w-0"}`} />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle className="border-line text-paper hover:border-lime hover:text-lime" />
          <a
            href="/contact"
            className="hidden items-center gap-1.5 rounded-full bg-lime px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-ink transition-transform duration-300 hover:scale-[1.04] sm:flex"
          >
            Start a Project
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
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className={`block py-2.5 font-display text-2xl font-bold ${pathname === l.href ? "text-lime" : "text-paper"}`}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="/contact"
                onClick={() => setOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-full bg-lime py-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink"
              >
                Start a Project
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
