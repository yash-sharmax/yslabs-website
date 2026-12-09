import Image from "next/image";
import Link from "next/link";
import { Code2, Mail, MessageCircle, Phone } from "lucide-react";
import {
  EMAIL,
  FOOTER_ABOUT,
  FOOTER_COPYRIGHT,
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICES,
  GITHUB_URL,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/content";

/** Four-column footer on deep navy. Social links only where real. */
export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col items-start gap-4">
          <Link href="/" className="flex items-center gap-2.5" aria-label="YS Labs — home">
            <Image
              src="/ys-mark.png"
              alt="YS Labs logo"
              width={36}
              height={40}
              className="h-9 w-auto"
            />
            <span className="font-display text-lg font-bold tracking-[0.18em] text-white">
              YS LABS
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-slate-400">{FOOTER_ABOUT}</p>
        </div>

        <nav aria-label="Quick links">
          <h3 className="mb-4 text-sm font-semibold tracking-[0.18em] text-white uppercase">
            Quick Links
          </h3>
          <ul className="space-y-2.5">
            {FOOTER_QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-slate-400 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h3 className="mb-4 text-sm font-semibold tracking-[0.18em] text-white uppercase">
            Services
          </h3>
          <ul className="space-y-2.5">
            {FOOTER_SERVICES.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="text-sm text-slate-400 transition-colors hover:text-white">
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-4 text-sm font-semibold tracking-[0.18em] text-white uppercase">
            Connect
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2.5 text-slate-400 transition-colors hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                {EMAIL}
              </a>
            </li>
            <li>
              <a href={PHONE_TEL} className="flex items-center gap-2.5 text-slate-400 transition-colors hover:text-white">
                <Phone className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-400 transition-colors hover:text-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-400 transition-colors hover:text-white"
              >
                <Code2 className="h-4 w-4 shrink-0 text-cyan" aria-hidden="true" />
                github.com/yash-sharmax
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:px-8">
          <p>{FOOTER_COPYRIGHT}</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
