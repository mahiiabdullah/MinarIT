"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { SERVICES } from "@/constants/site";

function fadeUp(inView: boolean) {
  return {
    initial: { opacity: 0, y: 24 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.5, ease: "easeOut" as const },
  };
}

export default function ServicesPage() {
  const listRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const listInView = useInView(listRef, { once: true, margin: "-80px" });
  const ctaInView = useInView(ctaRef, { once: true, margin: "-80px" });

  return (
    <div>
      {/* ── Section 1: Header ── */}
      <section className="pt-40 pb-16 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-violet-400 mb-4">
            What We Build
          </p>
          <h1 className="font-display text-3xl md:text-4xl text-white leading-snug">
            Custom systems and AI automation for businesses done with manual
            work.
          </h1>
          <p className="text-base text-slate-400 text-center mt-6">
            Every system is built for your exact workflow — not adapted from a
            generic template.
          </p>
        </div>
      </section>

      {/* ── Section 2: Services List ── */}
      <section className="py-16 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div ref={listRef} {...fadeUp(listInView)}>
            <ul>
              {SERVICES.map((service) => {
                const [num, ...rest] = service.split("  ");
                const name = rest.join("  ");
                return (
                  <li
                    key={service}
                    className="flex items-center gap-4 py-5"
                    style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    <span className="font-mono text-sm text-violet-600 w-8 shrink-0">
                      {num}
                    </span>
                    <span className="text-base text-white">{name}</span>
                  </li>
                );
              })}
            </ul>

            <p className="text-sm text-slate-400 mt-12 leading-relaxed">
              Projects start from $500 for a single module to $15,000 for a
              complete operating system. Monthly maintenance starts at
              $150/month.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Section 3: CTA ── */}
      <section className="py-16 px-6 text-center">
        <motion.div
          ref={ctaRef}
          {...fadeUp(ctaInView)}
          className="max-w-md mx-auto"
        >
          <p className="text-xl text-white">Not sure what you need?</p>
          <p className="text-sm text-slate-400 mt-3">
            Tell us about your business and we&apos;ll recommend exactly what to
            build.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-3 mt-8 rounded-lg text-sm font-medium text-white transition-all duration-200 hover:brightness-110"
            style={{ background: "linear-gradient(135deg, #8B5CF6, #7C3AED)" }}
          >
            Get in Touch
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
