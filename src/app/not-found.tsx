import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-[85vh] px-6 text-center">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 40%, rgba(139,92,246,0.12) 0%, transparent 70%)",
        }}
      />
      
      <div className="relative z-10">
        <p className="text-xs text-violet-400 tracking-widest uppercase">404</p>
        <h1 className="text-3xl font-display text-white mt-4">Page not found</h1>
        <p className="text-sm text-slate-400 mt-3">
          This page doesn&apos;t exist or was moved.
        </p>
        <div className="flex items-center justify-center gap-6 mt-8">
          <Link href="/" className="text-sm text-violet-400 hover:text-violet-300 transition-colors">
            Go home
          </Link>
          <Link href="/contact" className="text-sm text-violet-400 hover:text-violet-300 transition-colors">
            Contact us
          </Link>
        </div>
      </div>
    </div>
  )
}
