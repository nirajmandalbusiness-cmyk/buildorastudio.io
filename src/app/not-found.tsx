// src/app/not-found.tsx (404 page)
import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gradient mb-4">404</h1>
        <p className="text-text-secondary mb-8">This page doesn't exist.</p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-3 glass glass-hover text-white rounded-xl"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}