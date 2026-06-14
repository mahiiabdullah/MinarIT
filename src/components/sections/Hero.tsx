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
        className="relative z-10 flex flex-col items-center text-center w-full max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Label */}
        <p className="text-xs tracking-widest uppercase text-violet-400 mb-6">
          Business Automation Agency
        </p>

        {/* Headline */}
        <h1 className="font-display font-bold leading-tight flex flex-col items-center gap-2 md:gap-3">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.10 }}
            className="text-white text-5xl md:text-6xl"
          >
            Less Manual Work.
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="text-white text-5xl md:text-6xl"
          >
            More Revenue.
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="text-transparent bg-clip-text text-5xl md:text-6xl mt-2 md:mt-4"
            style={{ backgroundImage: "linear-gradient(to right, #8B5CF6, #06B6D4)" }}
          >
            One Custom System. Built for You.
          </motion.span>
        </h1>

        {/* Subtext */}
        <p className="text-base md:text-lg text-slate-400 text-center max-w-lg mx-auto mt-6">
          We replace manual work with custom software designed exclusively for how your business actually runs.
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

        {/* Stats */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 mt-16">
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold font-mono text-white">40+</span>
            <span className="text-xs text-slate-500 mt-1">Custom systems built</span>
          </div>
          
          <div className="hidden md:block w-px h-8 bg-white/10" />
          
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold font-mono text-white">6</span>
            <span className="text-xs text-slate-500 mt-1">Core industries served</span>
          </div>
          
          <div className="hidden md:block w-px h-8 bg-white/10" />
          
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold font-mono text-white">3x</span>
            <span className="text-xs text-slate-500 mt-1">Average client ROI</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
