// src/components/CaseStudies.tsx
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CaseStudyModal from './CaseStudyModal'

const caseStudies = [
  {
    id: 1,
    title: 'Retail Inventory System',
    problem: 'Manual stock tracking led to 23% inventory loss annually',
    solution: 'Automated tracking with predictive reordering algorithms',
    impact: 'Reduced inventory loss by 87% in 6 months',
    color: 'from-blue-500/20 to-cyan-500/20'
  },
  {
    id: 2,
    title: 'HR Management Platform',
    problem: 'Employee onboarding took 2 weeks with disconnected tools',
    solution: 'Integrated platform automating entire HR workflow',
    impact: 'Reduced onboarding time to 2 days',
    color: 'from-purple-500/20 to-pink-500/20'
  },
  {
    id: 3,
    title: 'E-commerce Automation Dashboard',
    problem: 'Order processing delays caused 15% cart abandonment',
    solution: 'Real-time order management with AI-powered routing',
    impact: 'Reduced processing time by 94%',
    color: 'from-emerald-500/20 to-teal-500/20'
  }
]

export default function CaseStudies() {
  const [selectedCase, setSelectedCase] = useState<typeof caseStudies[0] | null>(null)

  return (
    <section id="case-studies" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Results That Matter</h2>
          <p className="text-text-secondary text-lg">
            Real systems solving real business problems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((study, index) => (
            <motion.div
              key={study.id}
              className="card card-hover cursor-pointer group relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              onClick={() => setSelectedCase(study)}
            >
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${study.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              
              {/* Content */}
              <div className="relative z-10">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <div className="w-6 h-6 bg-accent rounded-lg" />
                </div>
                
                <h3 className="text-xl font-bold mb-3">{study.title}</h3>
                
                <div className="space-y-3 mb-6">
                  <div>
                    <p className="text-xs text-text-muted mb-1">Problem</p>
                    <p className="text-sm">{study.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs text-text-muted mb-1">Solution</p>
                    <p className="text-sm">{study.solution}</p>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-white/5">
                  <p className="text-sm font-semibold text-gradient">{study.impact}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCase && (
          <CaseStudyModal
            caseStudy={selectedCase}
            onClose={() => setSelectedCase(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}