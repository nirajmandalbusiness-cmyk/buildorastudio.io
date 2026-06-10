// src/components/home/CTASection.tsx - Premium final CTA
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="relative py-40 bg-[#1F305E] overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
          <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(255,152,0,0.08)_0%,_transparent_60%)] animate-pulse-glow" />
        </div>
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
      </div>
      
      <div className="container-brand-narrow relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Mini badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 glass-premium rounded-full px-4 py-2 mb-10"
          >
            <div className="w-2 h-2 rounded-full bg-[#FF9800] animate-pulse" />
            <span className="text-xs font-medium text-slate-300">
              Now accepting Q4 2026 projects
            </span>
          </motion.div>
          
          {/* Headline */}
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-white mb-6">
            Ready to build your
            <br />
            <span className="text-brand-gradient">next system?</span>
          </h2>
          
          {/* Subtext */}
          <p className="text-lg lg:text-xl text-slate-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Tell us what's slowing your business down. We'll design the system 
            that removes the friction and enables your next stage of growth.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/contact" className="btn-primary group text-lg px-10 py-5">
              <span className="relative z-10">Start the Conversation</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#FFB74D] to-[#FF9800] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>
            <Link href="/work" className="btn-secondary group text-lg px-10 py-5">
              <span className="relative z-10">View Case Studies</span>
            </Link>
          </div>
          
          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-8 text-sm text-slate-500"
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#FF9800]/10 flex items-center justify-center">
                <span className="text-[#FF9800] text-xs font-bold">40+</span>
              </div>
              <span>Systems Deployed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#FF9800]/10 flex items-center justify-center">
                <span className="text-[#FF9800] text-xs font-bold">4.9</span>
              </div>
              <span>Client Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#FF9800]/10 flex items-center justify-center">
                <span className="text-[#FF9800] text-xs font-bold">96%</span>
              </div>
              <span>Retention Rate</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#FF9800]/10 flex items-center justify-center">
                <span className="text-[#FF9800] text-xs font-bold">4mo</span>
              </div>
              <span>Avg. Time to ROI</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}