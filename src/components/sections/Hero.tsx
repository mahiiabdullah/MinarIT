"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative flex items-center justify-center min-h-[85vh] pt-24 pb-16 px-6 overflow-hidden"
      aria-label="Hero"
    >
      {/* Static radial background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 40%, rgba(139,92,246,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Content — single fade-up animation */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center w-full max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Label */}
        <p className="text-xs tracking-widest uppercase text-violet-400 mb-6">
          Business Automation Agency
        </p>

        {/* Headline */}
        <h1 className="font-display font-bold text-white leading-tight text-4xl md:text-6xl lg:text-7xl">
          We Automate the Work<br />
          Slowing Your Business Down
        </h1>

        {/* Subtext */}
        <p className="text-base md:text-lg text-slate-400 text-center max-w-md mx-auto mt-6">
          Custom software and AI for restaurants, clinics, NGOs, and e-commerce.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10 w-full sm:w-auto">
          <Link
            href="/case-studies"
            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 rounded-lg text-sm font-medium text-white transition-all duration-200 hover:brightness-110"
            style={{ background: "linear-gradient(135deg, #8B5CF6, #7C3AED)" }}
          >
            See Our Work
          </Link>
          <Link
            href="/contact"
            className="flex items-center justify-center w-full sm:w-auto px-6 py-3 rounded-lg text-sm font-medium text-slate-300 transition-all duration-200 hover:text-white hover:border-white"
            style={{ border: "1px solid rgba(255,255,255,0.15)" }}
          >
            Talk to Us
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
