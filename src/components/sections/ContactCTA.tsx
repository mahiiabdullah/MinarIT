"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SITE } from "@/constants/site";

type FormState = "idle" | "loading" | "sent" | "error";

function WhatsAppIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const inputClass =
  "w-full bg-transparent text-white text-sm px-4 py-3 rounded-lg outline-none transition-colors duration-200 placeholder-slate-600";
const inputStyle: React.CSSProperties = { border: "1px solid rgba(255,255,255,0.1)" };
const inputFocusStyle: React.CSSProperties = { border: "1px solid #8B5CF6" };

function StyledInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      {...props}
      className={inputClass}
      style={focused ? inputFocusStyle : inputStyle}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

function StyledTextarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <textarea
      {...props}
      className={`${inputClass} resize-none`}
      style={focused ? inputFocusStyle : inputStyle}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

export default function ContactCTA() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formState, setFormState] = useState<FormState>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setFormState("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) throw new Error("Failed");
      setFormState("sent");
    } catch {
      setFormState("error");
    }
  };

  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden"
      aria-label="Contact"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(139,92,246,0.10) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Heading */}
          <h2 className="font-display text-3xl md:text-4xl text-white text-center">
            Ready to stop doing this manually?
          </h2>
          <p className="text-base text-slate-400 text-center mt-4">
            Tell us about your business.{" "}
            <br className="hidden sm:block" />
            We&apos;ll tell you exactly what to build.
          </p>

          {/* Two contact options */}
          <div className="mt-12 flex flex-col md:flex-row items-start justify-center gap-8 md:gap-0">

            {/* ── OPTION A: WhatsApp ── */}
            <div className="w-full md:w-auto flex flex-col items-center gap-3 md:pr-8">
              <a
                href={SITE.whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 w-full md:w-auto px-6 h-[52px] rounded-lg text-sm font-medium transition-all duration-200 hover:brightness-110"
                style={{
                  background: "rgba(37,211,102,0.12)",
                  border: "1px solid rgba(37,211,102,0.3)",
                  color: "#25D366",
                  minWidth: "200px",
                }}
              >
                <WhatsAppIcon />
                Chat on WhatsApp
              </a>
              <p className="text-xs text-slate-500 text-center">
                Usually responds in minutes
              </p>
            </div>

            {/* ── OR divider ── */}
            <div className="flex md:flex-col items-center justify-center gap-3 w-full md:w-auto md:px-8 shrink-0">
              {/* Mobile: horizontal lines */}
              <div
                className="flex-1 h-px md:hidden"
                style={{ background: "rgba(255,255,255,0.06)" }}
              />
              {/* Desktop: vertical lines */}
              <div
                className="hidden md:block w-px flex-1"
                style={{ background: "rgba(255,255,255,0.06)", minHeight: "40px" }}
              />
              <span className="text-sm text-slate-600 shrink-0">or</span>
              <div
                className="flex-1 h-px md:hidden"
                style={{ background: "rgba(255,255,255,0.06)" }}
              />
              <div
                className="hidden md:block w-px flex-1"
                style={{ background: "rgba(255,255,255,0.06)", minHeight: "40px" }}
              />
            </div>

            {/* ── OPTION B: Quick form ── */}
            <div className="w-full md:w-auto md:pl-8" style={{ minWidth: "280px" }}>
              {formState === "sent" ? (
                <p className="text-sm text-slate-300 text-center py-6">
                  ✓ Message sent. We&apos;ll reply soon.
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
                  <StyledInput
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    aria-label="Your name"
                    disabled={formState === "loading"}
                  />
                  <StyledInput
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    aria-label="Email address"
                    disabled={formState === "loading"}
                  />
                  <StyledTextarea
                    rows={2}
                    placeholder="What's the biggest problem in your business?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    aria-label="Message"
                    disabled={formState === "loading"}
                  />

                  {formState === "error" && (
                    <p className="text-red-400 text-xs text-center">
                      Something went wrong. Try again.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={formState === "loading" || !name || !email || !message}
                    className="flex items-center justify-center w-full h-11 rounded-lg text-white text-sm font-medium transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed hover:brightness-110"
                    style={{ background: "linear-gradient(135deg, #8B5CF6, #7C3AED)" }}
                  >
                    {formState === "loading" ? "Sending…" : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
