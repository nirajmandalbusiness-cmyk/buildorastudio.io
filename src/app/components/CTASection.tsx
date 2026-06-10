// src/components/CTASection.tsx
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function CTASection() {
  return (
    <section id="cta" className="py-24">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Let's Build Your Next System
          </h2>
          <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            We work as your long-term technology partner, not just developers.
          </p>
          
          <Link
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-accent hover:bg-accent/90 text-white font-medium rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-accent/25 text-lg"
          >
            Book Discovery Call
          </Link>
        </motion.div>
      </div>
    </section>
  )
}