// src/app/layout.tsx - Updated body background
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import Navigation from '@/app/components/Navigation'
import Footer from '@/app/components/footer/Footer'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: 'Buildora Studio — Enterprise Software Systems',
  description: 'We engineer custom software systems that automate operations and scale businesses.',
  metadataBase: new URL('https://buildora.studio'),
}

export const viewport: Viewport = {
  themeColor: '#1F305E',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="font-sans bg-[#1F305E] text-slate-100 antialiased min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}