// src/components/navigation/Navigation.tsx
'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { HiMenu, HiX } from 'react-icons/hi'
import Logo from '@/app/components/brand/Logo'

const navigation = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'Process', href: '/process' },
  { label: 'About', href: '/about' },
]

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()

  // Fix hydration by only rendering after mount
  useEffect(() => {
    setMounted(true)
  }, [])

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY
    
    if (currentScrollY < 100) {
      setIsScrolled(false)
      setIsVisible(true)
    } else {
      setIsScrolled(true)
      setIsVisible(currentScrollY < lastScrollY || currentScrollY < 200)
    }
    
    setLastScrollY(currentScrollY)
  }, [lastScrollY])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 lg:px-8">
        <div className="container-wide">
          <div className="flex items-center justify-between h-20 md:h-24">
            <div className="w-40 h-8" /> {/* Placeholder */}
          </div>
        </div>
      </header>
    )
  }

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 lg:px-8"
        initial={{ y: 0 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="container-wide">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo - Already wrapped in Link from Logo component */}
            <div className="relative z-10">
              <Logo size="md" />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:block">
              <motion.div
                className="glass rounded-full px-3 py-2 flex items-center gap-1"
                animate={{
                  boxShadow: isScrolled 
                    ? '0 4px 24px -4px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.04)' 
                    : '0 0 0 0 rgba(0,0,0,0)'
                }}
              >
                {navigation.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                        isActive 
                          ? 'text-[#FF9800]' 
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="nav-active"
                          className="absolute inset-0 bg-[#FF9800]/10 rounded-full"
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </Link>
                  )
                })}
                
                <Link
                  href="/contact"
                  className="ml-3 px-5 py-2.5 text-sm font-medium text-white 
                             bg-[#FF9800] rounded-full hover:bg-[#FFB74D]
                             hover:shadow-[0_0_24px_-4px_rgba(255,152,0,0.4)]
                             transition-all duration-300"
                >
                  Start Project
                </Link>
              </motion.div>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden relative z-10 p-2 text-slate-400 hover:text-slate-200"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div 
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
              onClick={() => setIsMobileMenuOpen(false)} 
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 bottom-0 w-80 bg-[#1F305E] border-l border-white/[0.06] p-8"
            >
              {/* Mobile menu logo - Logo component already has Link, so don't wrap again */}
              <div className="mb-12">
                <Logo size="sm" />
              </div>
              
              <nav className="flex flex-col gap-2">
                {navigation.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block px-4 py-3 text-lg font-medium text-slate-400 
                                 hover:text-slate-200 rounded-xl hover:bg-white/[0.03]
                                 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <div className="mt-6 px-4">
                  <Link
                    href="/contact"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full px-4 py-3 text-center text-sm font-medium 
                               bg-[#FF9800] text-white rounded-xl hover:bg-[#FFB74D]"
                  >
                    Start Project
                  </Link>
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}