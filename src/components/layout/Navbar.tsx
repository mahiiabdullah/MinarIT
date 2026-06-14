"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { SITE, NAV_LINKS } from "@/constants/site";

// ── Logo ────────────────────────────────────────────────────────────
function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="flex items-center gap-2 min-h-[44px]"
      aria-label="Minar — Home"
    >
      {/* Pulsing violet dot */}
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
      </span>
      <span className="font-display font-semibold text-white text-lg tracking-tight">
        {SITE.name}
      </span>
    </Link>
  );
}

// ── Main Navbar ──────────────────────────────────────────────────────
export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // Close menu on route change (browser back button)
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* ── Navbar Bar ── */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[rgba(10,15,30,0.85)] backdrop-blur-md border-b border-white/[0.06]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Left: Logo */}
            <Logo />

            {/* Center: Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative flex flex-col items-center gap-1 text-sm transition-colors duration-200 min-h-[44px] justify-center ${
                      isActive
                        ? "text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: CTA + Hamburger */}
            <div className="flex items-center gap-3">
              {/* Desktop CTA */}
              <Link
                href="/contact"
                className="hidden lg:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white rounded-lg min-h-[44px]"
                style={{
                  background: "linear-gradient(135deg, #8B5CF6, #7C3AED)",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.filter = "brightness(1.15)")}
                onMouseLeave={(e) => (e.currentTarget.style.filter = "brightness(1)")}
              >
                Get Free Audit
              </Link>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMenuOpen((o) => !o)}
                className="lg:hidden flex items-center justify-center w-11 h-11 text-slate-300 hover:text-white transition-colors"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile Full-Screen Menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-40 flex flex-col bg-[#0A0F1E]"
            aria-modal="true"
            role="dialog"
          >
            {/* Subtle centered violet glow */}
            <div
              className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
              }}
            />

            {/* Menu Header */}
            <div className="flex items-center justify-between px-4 h-16 shrink-0 relative z-10">
              <Logo onClick={closeMenu} />
              <button
                onClick={closeMenu}
                className="flex items-center justify-center w-11 h-11 text-slate-300 hover:text-white transition-colors"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            {/* Menu Content */}
            <div className="flex-1 flex flex-col items-center justify-center gap-0 relative z-10 px-6">
              {/* Nav Links */}
              <nav className="flex flex-col items-center w-full mb-8">
                {NAV_LINKS.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + i * 0.08, duration: 0.25, ease: "easeOut" }}
                      className="w-full"
                    >
                      <Link
                        href={link.href}
                        onClick={closeMenu}
                        className={`flex items-center justify-center w-full h-16 font-display text-3xl font-medium transition-colors duration-200 ${
                          isActive ? "text-white" : "text-slate-400 hover:text-white"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.32, duration: 0.3 }}
                className="w-full h-px bg-white/[0.06] mb-8 origin-center"
              />

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36, duration: 0.25 }}
                className="w-full mb-10"
              >
                <Link
                  href="/contact"
                  onClick={closeMenu}
                  className="flex items-center justify-center w-full h-[52px] text-white font-medium rounded-lg text-base"
                  style={{ background: "linear-gradient(135deg, #8B5CF6, #7C3AED)" }}
                >
                  Get Free Audit
                </Link>
              </motion.div>

              {/* Contact info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.44, duration: 0.25 }}
                className="flex flex-col items-center gap-3"
              >
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-sm text-slate-500 hover:text-slate-300 transition-colors min-h-[44px] flex items-center"
                >
                  {SITE.email}
                </a>
                <a
                  href={SITE.whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-slate-500 hover:text-slate-300 transition-colors min-h-[44px] flex items-center"
                >
                  {SITE.whatsapp}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
