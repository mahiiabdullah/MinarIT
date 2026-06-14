import Link from "next/link";
import { SITE, NAV_LINKS } from "@/constants/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t"
      style={{ borderColor: "rgba(255,255,255,0.06)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-8">

        {/* ── Desktop: single row ── */}
        <div className="hidden md:flex items-center justify-between gap-6">

          {/* Left: Brand name */}
          <span className="font-display font-semibold text-white text-base">
            {SITE.name}
          </span>

          {/* Center: Nav links */}
          <nav className="flex items-center gap-6" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 hover:text-white transition-colors duration-200 min-h-[44px] flex items-center"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Contact */}
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${SITE.email}`}
              className="text-sm text-slate-400 hover:text-white transition-colors duration-200 min-h-[44px] flex items-center"
            >
              {SITE.email}
            </a>
            <a
              href={SITE.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-slate-400 hover:text-white transition-colors duration-200 min-h-[44px] flex items-center"
            >
              {SITE.whatsapp}
            </a>
          </div>
        </div>

        {/* ── Mobile: stacked, centered ── */}
        <div className="flex md:hidden flex-col items-center gap-6 text-center">

          {/* Brand */}
          <span className="font-display font-semibold text-white text-base">
            {SITE.name}
          </span>

          {/* Nav links */}
          <nav className="flex items-center gap-4" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 hover:text-white transition-colors duration-200 min-h-[44px] flex items-center"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Contact */}
          <div className="flex flex-col items-center gap-2">
            <a
              href={`mailto:${SITE.email}`}
              className="text-sm text-slate-400 hover:text-white transition-colors duration-200 min-h-[44px] flex items-center"
            >
              {SITE.email}
            </a>
            <a
              href={SITE.whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-slate-400 hover:text-white transition-colors duration-200 min-h-[44px] flex items-center"
            >
              {SITE.whatsapp}
            </a>
          </div>
        </div>

        {/* ── Copyright ── */}
        <p className="text-center text-xs text-slate-600 mt-6">
          © {year} Minar-IT
        </p>
      </div>
    </footer>
  );
}
