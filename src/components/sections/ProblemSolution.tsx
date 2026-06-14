"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const PROBLEMS = [
  { icon: "📋", text: "Inventory tracked in Excel or a notebook" },
  { icon: "💬", text: "Orders managed through WhatsApp groups" },
  { icon: "🕐", text: "Reports assembled manually every month" },
  { icon: "❌", text: "No real-time view of your business" },
];

const SOLUTIONS = [
  "Live inventory with automatic low-stock alerts",
  "Central order dashboard with AI processing",
  "Daily and monthly reports that generate themselves",
  "One dashboard showing everything, always",
];

export default function ProblemSolution() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-24 px-6"
      aria-label="Problem and Solution"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="grid md:grid-cols-[1fr_1px_1fr] gap-12 md:gap-0"
        >
          {/* LEFT — Problem */}
          <div className="md:pr-12">
            <p className="text-xs tracking-wide uppercase text-slate-500 mb-6">
              Sound familiar?
            </p>
            <ul className="flex flex-col gap-5">
              {PROBLEMS.map(({ icon, text }) => (
                <li key={text} className="flex items-start gap-4">
                  <span className="text-xl leading-none mt-0.5 shrink-0" aria-hidden="true">
                    {icon}
                  </span>
                  <span className="text-base text-slate-400">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* DIVIDER — desktop only */}
          <div
            className="hidden md:block w-px self-stretch"
            style={{ background: "rgba(255,255,255,0.06)" }}
            aria-hidden="true"
          />

          {/* MOBILE DIVIDER */}
          <div
            className="md:hidden h-px w-full"
            style={{ background: "rgba(255,255,255,0.06)" }}
            aria-hidden="true"
          />

          {/* RIGHT — Solution */}
          <div className="md:pl-12">
            <p className="text-xs tracking-wide uppercase text-slate-500 mb-6">
              Here&apos;s what changes.
            </p>
            <ul className="flex flex-col gap-5">
              {SOLUTIONS.map((text) => (
                <li key={text} className="flex items-start gap-4">
                  {/* Violet circle checkmark */}
                  <span
                    className="flex items-center justify-center w-5 h-5 rounded-full shrink-0 mt-0.5"
                    style={{ background: "rgba(139,92,246,0.2)" }}
                    aria-hidden="true"
                  >
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 12 12"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 6l3 3 5-5"
                        stroke="#8B5CF6"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-base text-white">{text}</span>
                </li>
              ))}
            </ul>

            <p className="text-sm text-slate-500 italic mt-8">
              Built for your exact workflow. Not generic software.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
