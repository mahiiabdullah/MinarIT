"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { CASE_STUDIES } from "@/constants/site";

export default function CaseStudiesPage() {
  const gridRef = useRef<HTMLDivElement>(null);
  const gridInView = useInView(gridRef, { once: true, margin: "-80px" });

  return (
    <div>
      {/* ── Section 1: Header ── */}
      <section className="pt-40 pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-violet-400 mb-4">
            Our Work
          </p>
          <h1 className="font-display text-3xl md:text-4xl text-white max-w-xl leading-snug">
            Systems we&apos;ve built and the results they delivered.
          </h1>
        </div>
      </section>

      {/* ── Section 2: Cards ── */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            ref={gridRef}
            initial={{ opacity: 0, y: 24 }}
            animate={gridInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {CASE_STUDIES.map((cs) => (
              <article
                key={cs.slug}
                className="glass p-6 flex flex-col transition-colors duration-200 hover:border-white/20"
              >
                {/* Industry badge */}
                <span
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium w-fit"
                  style={{ background: `${cs.color}26`, color: cs.color }}
                >
                  {cs.industry}
                </span>

                {/* Problem */}
                <p className="text-sm text-slate-400 mt-4">{cs.problem}</p>

                {/* What was built */}
                <p className="text-sm text-slate-300 mt-2">{cs.built}</p>

                {/* Result number */}
                <div className="mt-auto pt-6">
                  <p
                    className="font-display font-bold text-3xl"
                    style={{ color: cs.color }}
                  >
                    {cs.resultNumber}
                    {cs.resultLabel.includes("times") ? "x" : "%"}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">{cs.resultLabel}</p>
                </div>

                {/* Read more */}
                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="text-sm text-violet-400 hover:text-violet-300 transition-colors mt-4 inline-flex items-center gap-1"
                >
                  Read more &rarr;
                </Link>
              </article>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
