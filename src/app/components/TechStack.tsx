// src/components/TechStack.tsx
'use client'

import { motion } from 'framer-motion'
import { SiNextdotjs, SiNodedotjs, SiFlutter, SiFirebase, SiAmazonaws } from 'react-icons/si'

const technologies = [
  { Icon: SiNextdotjs, name: 'Next.js' },
  { Icon: SiNodedotjs, name: 'Node.js' },
  { Icon: SiFlutter, name: 'Flutter' },
  { Icon: SiFirebase, name: 'Firebase' },
  { Icon: SiAmazonaws, name: 'AWS' }
]

export default function TechStack() {
  return (
    <section className="py-24 border-y border-white/5">
      <div className="container mx-auto px-6">
        <motion.div
          className="flex flex-wrap justify-center gap-12 md:gap-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              className="flex flex-col items-center gap-2 text-text-muted hover:text-accent transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <tech.Icon className="w-8 h-8" />
              <span className="text-xs font-medium">{tech.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}