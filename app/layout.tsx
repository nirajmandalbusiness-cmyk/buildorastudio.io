// src/app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import DynamicNav from '@/components/DynamicNav'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Buildora Studio - Software That Helps Businesses Operate Smarter',
  description: 'We build custom software systems that automate operations, improve efficiency, and help businesses scale with clarity and control.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans bg-background text-text-primary antialiased`}>
        <DynamicNav />
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  )
}