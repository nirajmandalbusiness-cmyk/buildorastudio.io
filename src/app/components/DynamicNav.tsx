// src/components/DynamicNav.tsx
'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { HiMenu, HiX } from 'react-icons/hi'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#case-studies' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#cta' },
]

export default function DynamicNav() {
  const [isExpanded, setIsExpanded] = useState(true)
  const [prevScrollPos, setPrevScrollPos] = useState(0)
  const [visible, setVisible] = useState(true)

  const handleScroll = useCallback(() => {
    const currentScrollPos = window.scrollY
    const scrollingUp = prevScrollPos > currentScrollPos
    
    if (currentScrollPos < 100) {
      setVisible(true)
      setIsExpanded(true)
    } else if (scrollingUp) {
      setVisible(true)
      setIsExpanded(true)
    } else {
      setIsExpanded(false)
    }
    
    setPrevScrollPos(currentScrollPos)
  }, [prevScrollPos])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  return (
    <motion.nav
      className="fixed top-4 left-1/3 -translate-x-1/2 z-50"
      initial={{ y: -100 }}
      animate={{ y: visible ? 0 : -100 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <motion.div
        className="glass rounded-full px-4 py-3 flex items-center gap-2 shadow-2xl shadow-accent/5"
        animate={{
          width: isExpanded ? 'auto' : 'auto',
          padding: isExpanded ? '12px 24px' : '12px 16px',
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => window.scrollY > 100 && setIsExpanded(false)}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mr-2">
          <div className="w-8 h-8 bg-gradient-to-br from-accent to-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">B</span>
          </div>
          <AnimatePresence>
            {isExpanded && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="text-white font-medium whitespace-nowrap overflow-hidden"
              >
                Buildora
              </motion.span>
            )}
          </AnimatePresence>
        </Link>

        {/* Navigation Items */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="flex items-center gap-1"
            >
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-3 py-1.5 rounded-full text-sm text-text-secondary hover:text-white hover:bg-white/5 transition-colors duration-200"
                >
                  {item.label}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.nav>
  )
}