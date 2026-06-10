// src/components/TrustStrip.tsx
'use client'

import { motion } from 'framer-motion'

const trustItems = [
  'Custom Software',
  'Business Automation', 
  'SaaS Development',
  'Mobile Applications',
  'AI Systems',
]

export default function TrustStrip() {
  return (
    <section className="border-y border-white/5 py-8">
      <div className="container mx-auto px-6">
        <motion.div
          className="flex flex-wrap justify-center gap-8 md:gap-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {trustItems.map((item, index) => (
            <motion.span
              key={item}
              className="text-sm font-medium text-text-secondary"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              {item}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}