'use client'
 
import { useEffect } from 'react'
import Link from 'next/link'
 
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])
 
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
        <p className="text-xs text-violet-400 tracking-widest uppercase">Error</p>
        <h1 className="text-3xl font-display text-white mt-4">Something went wrong</h1>
        <p className="text-sm text-slate-400 mt-3">
          An unexpected error occurred. Please try again.
        </p>
        <div className="flex flex-col items-center justify-center gap-6 mt-8">
          <button
            onClick={() => reset()}
            className="text-sm text-violet-400 hover:text-violet-300 transition-colors"
          >
            Try Again
          </button>
          <Link href="/" className="text-sm text-violet-400 hover:text-violet-300 transition-colors">
            Go home
          </Link>
        </div>
      </div>
    </div>
  )
}
