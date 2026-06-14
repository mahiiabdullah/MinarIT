"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { CASE_STUDIES } from "@/constants/site";

export default function FeaturedWork() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const featured = CASE_STUDIES.slice(0, 3);

  return (
    <section
      ref={ref}
      className="py-24 px-6"
      aria-label="Featured Work"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Section heading — left aligned */}
          <div className="mb-12">
            <h2 className="font-display text-2xl md:text-3xl text-white">
              Work we&apos;ve done
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Real businesses. Real problems. Real results.
            </p>
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.map((cs) => (
              <article
                key={cs.slug}
                className="glass p-6 flex flex-col transition-colors duration-200 hover:border-white/20"
              >
                {/* Industry badge */}
                <span
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium w-fit"
                  style={{
                    background: `${cs.color}26`,
                    color: cs.color,
                  }}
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
          </div>

          {/* See all */}
          <div className="mt-10 text-center">
            <Link
              href="/case-studies"
              className="text-sm text-slate-400 hover:text-white transition-colors duration-200"
            >
              See all case studies &rarr;
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
