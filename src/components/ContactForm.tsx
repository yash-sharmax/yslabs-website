"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
} from "lucide-react";
import { SERVICES, WHATSAPP_URL } from "@/lib/data";

/**
 * Enquiry form, powered by Web3Forms (https://web3forms.com) — NO captcha.
 * Spam protection is Web3Forms' invisible honeypot field (botcheck) only.
 *
 * The access key is a PUBLIC Web3Forms key — it is designed to live in
 * client-side form code (every Web3Forms HTML snippet embeds it), so it is
 * committed here. It can be overridden with the client env variable
 * NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY if ever rotated. Form: "YS Labs Contact
 * Form" (Free plan, 250 submissions/month), recipient team.yslabs@gmail.com,
 * Captcha Protection: None.
 */
const ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
  "c92d43c6-b677-4d67-b8e4-6f83c9444d3d";
const PLACEHOLDER_KEYS = ["", "YOUR_ACCESS_KEY_HERE", "YOUR_WEB3FORMS_ACCESS_KEY"];
const CONFIGURED = !!ACCESS_KEY && !PLACEHOLDER_KEYS.includes(ACCESS_KEY);

type Status = "idle" | "sending" | "success" | "error";

const FIELD_CLASS =
  "w-full rounded-xl border border-line bg-ink px-4 py-3 text-sm text-paper placeholder:text-mute/60 outline-none transition-colors duration-300 focus:border-accent/70";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const botcheckRef = useRef<HTMLInputElement>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();
    if (!cleanName || !cleanEmail || !cleanMessage) {
      setError("Please fill in your name, email and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("That email doesn't look right — please check it.");
      return;
    }

    setError("");
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: cleanName,
          email: cleanEmail,
          service,
          message: cleanMessage,
          subject: "New enquiry from YS Labs website",
          from_name: "YS Labs Website",
          // Honeypot: humans never check this box; bots do, and Web3Forms
          // then treats the submission as spam.
          botcheck: botcheckRef.current?.checked ?? false,
        }),
      });
      const data: { success?: boolean; message?: string } = await res
        .json()
        .catch(() => ({}));
      if (res.ok && data.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setError(
          data.message ||
            "Something went wrong while sending. Please try again, or message us on WhatsApp."
        );
      }
    } catch {
      setStatus("error");
      setError(
        "Couldn't reach the form service. Please check your connection, or message us on WhatsApp."
      );
    }
  }

  function reset() {
    setName("");
    setEmail("");
    setService(SERVICES[0].title);
    setMessage("");
    setError("");
    setStatus("idle");
  }

  /* --- Not configured yet: say so plainly, point at WhatsApp. --- */
  if (!CONFIGURED) {
    return (
      <div
        className="flex h-full flex-col rounded-2xl border border-line bg-panel p-6 sm:p-8"
        role="status"
      >
        <h3 className="font-display text-2xl font-bold text-paper">
          Send an enquiry
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-mute">
          The enquiry form isn&apos;t configured yet — it needs its access key
          before it can send messages.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-mute">
          Till then, the fastest way to reach us is WhatsApp — we reply there.
        </p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.15em] text-ink transition-transform duration-300 hover:scale-[1.04] active:scale-95"
        >
          <MessageCircle className="size-4" />
          Chat on WhatsApp
        </a>
      </div>
    );
  }

  /* --- Sent: inline success, no redirect. --- */
  if (status === "success") {
    return (
      <div
        className="flex h-full flex-col items-start justify-center rounded-2xl border border-accent/50 bg-accent/[0.05] p-6 sm:p-8"
        role="status"
      >
        <span className="grid size-12 place-items-center rounded-full bg-accent text-ink">
          <CheckCircle2 className="size-6" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-bold text-paper sm:text-3xl">
          Thanks! We&apos;ll reply on WhatsApp.
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-mute">
          Your enquiry is with us. If you&apos;d like a faster answer, message
          us directly — it takes a minute.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.15em] text-ink transition-transform duration-300 hover:scale-[1.04] active:scale-95"
          >
            Chat on WhatsApp
            <ArrowUpRight className="size-4" />
          </a>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] text-paper transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  /* --- The form. --- */
  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex h-full flex-col rounded-2xl border border-line bg-panel p-6 sm:p-8"
    >
      <h3 className="font-display text-2xl font-bold text-paper">
        Send an enquiry
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-mute">
        Tell us what you need — we reply within a day.
      </p>

      {/* Honeypot: invisible to humans, no captcha, no user action. */}
      <input
        ref={botcheckRef}
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enquiry-name"
            className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-mute"
          >
            Your name *
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Yash Sharma"
            className={FIELD_CLASS}
          />
        </div>
        <div>
          <label
            htmlFor="enquiry-email"
            className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-mute"
          >
            Email *
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={FIELD_CLASS}
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="enquiry-service"
          className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-mute"
        >
          What do you need?
        </label>
        <div className="relative">
          <select
            id="enquiry-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={`${FIELD_CLASS} appearance-none pr-10`}
          >
            {SERVICES.map((s) => (
              <option key={s.title} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-mute"
            aria-hidden
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="enquiry-message"
          className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-mute"
        >
          Message *
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your business and what you need built…"
          className={`${FIELD_CLASS} resize-y`}
        />
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-red-400"
        >
          <AlertTriangle className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.15em] text-ink transition-all duration-300 hover:scale-[1.04] active:scale-95 disabled:cursor-wait disabled:opacity-60 disabled:hover:scale-100"
        >
          {status === "sending" ? "Sending…" : "Send enquiry"}
          <ArrowUpRight className="size-4" />
        </button>
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
          No account needed
        </span>
      </div>
    </form>
  );
}
