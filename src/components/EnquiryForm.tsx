"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { SERVICE_OPTIONS, WHATSAPP_NUMBER } from "@/lib/content";

/**
 * Enquiry form. No backend exists — on submit it validates and opens a
 * pre-filled WhatsApp message to the business number with the details.
 */
export default function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const inputCls =
    "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 outline-none transition-all focus:border-blue focus:ring-2 focus:ring-blue/20";

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (details.trim().length < 10) {
      setError("Please describe your project in a few words (at least 10 characters).");
      return;
    }
    const lines = [
      "Hello YS Labs, I would like to send an enquiry.",
      "",
      `Name: ${name.trim()}`,
      org.trim() ? `Business / Organization: ${org.trim()}` : null,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Service interested in: ${service}`,
      "",
      `Project description: ${details.trim()}`,
    ]
      .filter(Boolean)
      .join("\n");
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines)}`;
    setSent(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={onSubmit}
      className={`rounded-2xl border border-line bg-white p-6 shadow-xl shadow-blue/5 sm:p-8 ${
        compact ? "" : ""
      }`}
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-name" className="mb-1.5 block text-sm font-semibold text-ink">
            Full Name *
          </label>
          <input
            id="enq-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            autoComplete="name"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="enq-org" className="mb-1.5 block text-sm font-semibold text-ink">
            Business / Organization
          </label>
          <input
            id="enq-org"
            type="text"
            value={org}
            onChange={(e) => setOrg(e.target.value)}
            placeholder="Company or school name"
            autoComplete="organization"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="enq-email" className="mb-1.5 block text-sm font-semibold text-ink">
            Email Address *
          </label>
          <input
            id="enq-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="enq-phone" className="mb-1.5 block text-sm font-semibold text-ink">
            Phone Number
          </label>
          <input
            id="enq-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Your phone number"
            autoComplete="tel"
            className={inputCls}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="enq-service" className="mb-1.5 block text-sm font-semibold text-ink">
            Service Interested In
          </label>
          <select
            id="enq-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={inputCls}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
            <option value="Other / Not sure yet">Other / Not sure yet</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="enq-details" className="mb-1.5 block text-sm font-semibold text-ink">
            Project Description *
          </label>
          <textarea
            id="enq-details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Tell us what you want to build or improve…"
            rows={4}
            className={`${inputCls} resize-y`}
          />
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}
      {sent && !error ? (
        <p role="status" className="mt-4 rounded-lg bg-blue-50 px-4 py-3 text-sm font-medium text-blue-700">
          Opening WhatsApp with your enquiry — press send there to deliver it to us.
        </p>
      ) : null}

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue/25 transition-all hover:bg-blue-dark sm:w-auto"
      >
        Send Enquiry
        <Send className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}
