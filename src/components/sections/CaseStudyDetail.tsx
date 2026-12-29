"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import type { CASE_STUDIES } from "@/constants/site";

type CaseStudy = (typeof CASE_STUDIES)[number];

// ── Animated counter ────────────────────────────────────────────────
function CountUp({
  target,
  color,
  label,
  suffix,
}: {
  target: number;
  color: string;
  label: string;
  suffix: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1500;
    const steps = 40;
    const interval = duration / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setCount(Math.round((target / steps) * step));
      if (step >= steps) {
        setCount(target);
        clearInterval(timer);
      }
    }, interval);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <div ref={ref} className="glass p-6 text-center">
      <p className="font-display font-bold text-4xl" style={{ color }}>
        {count}
        {suffix}
      </p>
      <p className="text-xs text-slate-500 mt-2">{label}</p>
    </div>
  );
}

// ── Main component ──────────────────────────────────────────────────
export default function CaseStudyDetail({ cs }: { cs: CaseStudy }) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bodyInView = useInView(bodyRef, { once: true, margin: "-80px" });
  const ctaInView = useInView(ctaRef, { once: true, margin: "-80px" });

  const suffix = cs.resultLabel.includes("times") ? "x" : "%";

  return (
    <div>
      {/* ── Section 1: Header ── */}
      <section className="pt-40 pb-12 px-6">
        <div className="max-w-2xl mx-auto">
          {/* Industry badge */}
          <span
            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
            style={{ background: `${cs.color}26`, color: cs.color }}
          >
            {cs.industry}
          </span>

          {/* Client */}
          <p className="text-sm text-slate-500 mt-3">{cs.client}</p>

          {/* Title */}
          <h1 className="font-display text-3xl text-white mt-4 leading-snug">
            How we solved {cs.problem.toLowerCase()} for a {cs.industry.toLowerCase()}
          </h1>
        </div>
      </section>

      {/* ── Section 2: Body ── */}
      <section className="px-6 pb-16">
        <motion.div
          ref={bodyRef}
          initial={{ opacity: 0, y: 24 }}
          animate={bodyInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-2xl mx-auto space-y-12"
        >
          {/* Block 1 — Problem */}
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500 mb-3">
              The Problem
            </p>
            <p className="text-base text-slate-300 leading-relaxed">{cs.problem}</p>
          </div>

          {/* Block 2 — What We Built */}
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500 mb-3">
              What We Built
            </p>
            <ul className="flex flex-col gap-3">
              {cs.systems.map((system) => (
                <li key={system} className="flex items-start gap-3">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-base text-slate-300">{system}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Block 3 — Results */}
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500 mb-4">
              The Results
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <CountUp
                target={cs.resultNumber}
                color={cs.color}
                label={cs.resultLabel}
                suffix={suffix}
              />
              {/* Two supporting stat placeholders that give context */}
              <div className="glass p-6 text-center">
                <p className="font-display font-bold text-4xl text-slate-300">
                  ↑
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  Staff time reclaimed weekly
                </p>
              </div>
              <div className="glass p-6 text-center">
                <p className="font-display font-bold text-4xl text-slate-300">
                  0
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  Manual spreadsheets remaining
                </p>
              </div>
            </div>
          </div>

          {/* Block 4 — Testimonial */}
          <div>
            <p
              className="text-6xl leading-none font-serif select-none"
              style={{ color: "rgba(91,33,182,0.4)" }}
              aria-hidden="true"
            >
              &ldquo;
            </p>
            <blockquote className="text-lg text-slate-300 italic leading-relaxed -mt-4">
              {cs.quote}
            </blockquote>
            <footer className="mt-4">
              <p className="text-sm text-white font-medium">{cs.name}</p>
              <p className="text-xs text-slate-500">{cs.role}</p>
            </footer>
          </div>
        </motion.div>
      </section>

      {/* ── Block 5: CTA ── */}
      <section className="pb-24 px-6">
        <motion.div
          ref={ctaRef}
          initial={{ opacity: 0, y: 24 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-2xl mx-auto text-center mt-16"
        >
          <p className="text-xl text-white">
            Want results like this for your business?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 mt-6 rounded-lg text-sm font-medium text-white transition-all duration-200 hover:brightness-110"
            style={{ background: "linear-gradient(135deg, #8B5CF6, #7C3AED)" }}
          >
            Let&apos;s Talk
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
