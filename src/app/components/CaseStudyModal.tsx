// src/components/CaseStudyModal.tsx
'use client'

import { motion } from 'framer-motion'
import { HiX } from 'react-icons/hi'

interface CaseStudyModalProps {
  caseStudy: {
    id: number
    title: string
    problem: string
    solution: string
    impact: string
  }
  onClose: () => void
}

export default function CaseStudyModal({ caseStudy, onClose }: CaseStudyModalProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      
      {/* Modal */}
      <motion.div
        className="relative bg-surface rounded-2xl border border-white/10 p-8 max-w-2xl w-full"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-text-secondary hover:text-white transition-colors"
        >
          <HiX className="w-5 h-5" />
        </button>

        <h2 className="text-3xl font-bold mb-6">{caseStudy.title}</h2>
        
        <div className="space-y-6">
          <div>
            <h3 className="text-sm text-text-muted mb-2">The Problem</h3>
            <p className="text-lg">{caseStudy.problem}</p>
          </div>
          
          <div>
            <h3 className="text-sm text-text-muted mb-2">Our Solution</h3>
            <p className="text-lg">{caseStudy.solution}</p>
          </div>
          
          <div className="pt-4 border-t border-white/10">
            <h3 className="text-sm text-text-muted mb-2">Impact</h3>
            <p className="text-xl font-semibold text-gradient">{caseStudy.impact}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}