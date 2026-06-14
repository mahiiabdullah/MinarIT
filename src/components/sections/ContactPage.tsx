"use client";

import { useState } from "react";
import { SITE } from "@/constants/site";

type FormState = "idle" | "loading" | "sent" | "error";

const BUDGETS = [
  "Under $500",
  "$500 – $2,000",
  "$2,000 – $8,000",
  "$8,000+",
  "Not sure yet",
];

// ── Shared input styles ──────────────────────────────────────────────
const baseClass =
  "w-full text-white text-base px-4 py-3 rounded-[10px] outline-none transition-all duration-200 placeholder-slate-600";
const idleStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.1)",
};
const focusStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.06)",
  border: "1px solid #8B5CF6",
};

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      {...props}
      className={baseClass}
      style={focused ? focusStyle : idleStyle}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <textarea
      {...props}
      className={`${baseClass} resize-none`}
      style={focused ? focusStyle : idleStyle}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <select
      {...props}
      className={`${baseClass} cursor-pointer`}
      style={
        focused
          ? { ...focusStyle, background: "#0d1326" }
          : { ...idleStyle, background: "#0d1326" }
      }
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-slate-400">{label}</label>
      {children}
    </div>
  );
}

// ── Contact info block ───────────────────────────────────────────────
function DirectContact() {
  return (
    <div>
      <h2 className="text-lg text-white mb-8">Or reach us directly</h2>

      {/* WhatsApp */}
      <div>
        <p className="text-xs text-slate-500 mb-1">WhatsApp</p>
        <a
          href={SITE.whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-slate-300 hover:text-white transition-colors inline-flex items-center gap-2 min-h-[44px]"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="text-emerald-500 shrink-0"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          {SITE.whatsapp}
        </a>
      </div>

      {/* Email */}
      <div className="mt-6">
        <p className="text-xs text-slate-500 mb-1">Email</p>
        <a
          href={`mailto:${SITE.email}`}
          className="text-sm text-slate-300 hover:text-white transition-colors inline-flex items-center min-h-[44px]"
        >
          {SITE.email}
        </a>
      </div>

      {/* Response time */}
      <p className="text-xs text-slate-500 leading-relaxed mt-8">
        We typically respond within 2–4 hours during business hours
        <br />
        (Sat–Thu, 9AM–6PM GMT+6)
      </p>
    </div>
  );
}

// ── Main page ────────────────────────────────────────────────────────
export default function ContactPage() {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [message, setMessage] = useState("");
  const [budget, setBudget] = useState("");
  const [formState, setFormState] = useState<FormState>("idle");

  const canSubmit =
    name.trim() && email.trim() && message.trim() && formState !== "loading";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setFormState("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, business, email, whatsapp, message, budget }),
      });
      if (!res.ok) throw new Error("Failed");
      setFormState("sent");
    } catch {
      setFormState("error");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-16 md:gap-20">

        {/* ── LEFT: Form ── */}
        <div className="pt-40 pb-24">
          <h1 className="font-display text-3xl text-white">
            Let&apos;s talk about your business
          </h1>
          <p className="text-sm text-slate-400 mt-3 mb-10">
            We read every message and respond within a few hours.
          </p>

          {formState === "sent" ? (
            <p className="text-emerald-400 text-sm py-6">
              ✓ Message sent. We&apos;ll be in touch soon.
            </p>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
              <Field label="Your name">
                <Input
                  type="text"
                  placeholder="Ahmed Rahman"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={formState === "loading"}
                  aria-label="Your name"
                />
              </Field>

              <Field label="Type of business">
                <Input
                  type="text"
                  placeholder="e.g. Restaurant, Clinic, NGO"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  disabled={formState === "loading"}
                  aria-label="Type of business"
                />
              </Field>

              <Field label="Email address">
                <Input
                  type="email"
                  placeholder="ahmed@yourbusiness.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={formState === "loading"}
                  aria-label="Email address"
                />
              </Field>

              <Field label="WhatsApp number">
                <Input
                  type="tel"
                  placeholder="+880 1XXX XXX XXX"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  disabled={formState === "loading"}
                  aria-label="WhatsApp number"
                />
              </Field>

              <Field label="What's the biggest problem in your business right now?">
                <Textarea
                  rows={4}
                  placeholder="Tell us what's slowing you down..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  disabled={formState === "loading"}
                  aria-label="Message"
                />
              </Field>

              <Field label="Rough budget range">
                <Select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  disabled={formState === "loading"}
                  aria-label="Budget range"
                >
                  <option value="" disabled>
                    Select a range…
                  </option>
                  {BUDGETS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </Select>
              </Field>

              {formState === "error" && (
                <p className="text-red-400 text-sm text-center">
                  Something went wrong. Try again.
                </p>
              )}

              <button
                type="submit"
                disabled={!canSubmit}
                className="flex items-center justify-center w-full h-[52px] mt-3 rounded-lg text-white text-sm font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-110"
                style={{ background: "linear-gradient(135deg, #8B5CF6, #7C3AED)" }}
              >
                {formState === "loading" ? (
                  <>
                    <svg
                      className="animate-spin mr-2 h-4 w-4"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4l3-3-3-3V0a12 12 0 100 24v-4l-3 3 3 3v4a12 12 0 010-24z"
                      />
                    </svg>
                    Sending…
                  </>
                ) : (
                  "Send Message"
                )}
              </button>
            </form>
          )}
        </div>

        {/* ── RIGHT: Direct contact — sticky desktop, stacked mobile ── */}
        <div className="pb-16 md:pb-0">
          {/* Mobile: divider + contact info below form */}
          <div
            className="md:hidden h-px w-full mb-10"
            style={{ background: "rgba(255,255,255,0.06)" }}
            aria-hidden="true"
          />

          {/* Desktop: sticky */}
          <div className="md:sticky md:top-32 md:pt-40">
            <DirectContact />
          </div>
        </div>
      </div>
    </div>
  );
}
