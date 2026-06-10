// src/components/brand/Logo.tsx - With correct aspect ratio
'use client'

import Image from 'next/image'
import Link from 'next/link'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  linkToHome?: boolean
}

const sizeMap: Record<string, string> = {
  sm: 'h-6',
  md: 'h-8',
  lg: 'h-10',
  xl: 'h-16',
}

export default function Logo({
  size = 'md',
  className = '',
  linkToHome = true
}: LogoProps) {
  const sizeClass = sizeMap[size] || sizeMap.md

  // Remove the h-* class and just let the image determine its own size
  const imageElement = (
    <img
      src="/images/Buildora.png"
      alt="Buildora"
      className={`${sizeClass} w-auto object-contain object-left ${className}`}
    />
  )

  if (linkToHome) {
    return (
      <Link
        href="/"
        className="inline-flex items-center"
        aria-label="Buildora Home"
      >
        {imageElement}
      </Link>
    )
  }

  return imageElement
}