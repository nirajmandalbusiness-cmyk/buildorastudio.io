// src/components/Process.tsx
'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Understand Business',
    description: 'We dive deep into your operations, goals, and challenges to identify where systems can create the most impact.'
  },
  {
    number: '02',
    title: 'System Design',
    description: 'Architect a solution that fits your workflow, integrates with existing tools, and scales with your growth.'
  },
  {
    number: '03',
    title: 'Development & Testing',
    description: 'Build and rigorously test the system in stages, with your team involved at every milestone.'
  },
  {
    number: '04',
    title: 'Deployment & Scaling',
    description: 'Launch with confidence, monitor performance, and continuously optimize as your business evolves.'
  }
]

export default function Process() {
  return (
    <section id="process" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">How We Work</h2>
          <p className="text-text-secondary text-lg">
            A structured approach to building reliable systems.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent/50 via-accent to-accent/50 hidden md:block" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                className="relative flex items-start gap-8"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                {/* Number Circle */}
                <div className="flex-shrink-0 w-16 h-16 bg-surface rounded-2xl flex items-center justify-center border border-white/10 text-accent font-bold text-lg relative z-10">
                  {step.number}
                </div>

                {/* Content */}
                <div className="flex-1 pt-3">
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-text-secondary">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}