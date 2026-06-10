// src/components/home/HeroSection.tsx - With proper padding
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import SystemCoreWithOrbits from '@/app/components/svgs/SystemCoreWithOrbits'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#1F305E]">
      {/* Background effects */}
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute inset-0 bg-dots opacity-20" />
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-glow-orb before:top-0 before:right-0 animate-pulse-glow" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-glow-orb before:bottom-0 before:left-0 animate-pulse-glow" 
           style={{ animationDelay: '1.5s' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1F305E]/50" />
      
      <div className="container-wide relative w-full">
        <div className="py-24 md:py-32 lg:py-40">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left Content */}
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                {/* Enterprise badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="inline-flex items-center gap-3 glass rounded-full px-5 py-2.5 mb-12"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF9800] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF9800]" />
                  </span>
                  <span className="text-xs font-medium tracking-wider text-[#FFB74D] uppercase">
                    Enterprise Systems Engineering
                  </span>
                </motion.div>
                
                {/* Main headline */}
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="heading-xl text-white mb-8"
                >
                  We engineer
                  <br />
                  <span className="text-gradient">software systems</span>
                  <br />
                  that scale.
                </motion.h1>
                
                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="body-lg mb-12 max-w-xl"
                >
                  Custom platforms engineered to automate operations, 
                  unify business data, and enable growth without 
                  operational friction.
                </motion.p>
                
                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="flex flex-col sm:flex-row gap-4 mb-16"
                >
                  <Link href="/contact" className="btn-primary group">
                    <span className="relative z-10">Discuss Your Project</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#FFB74D] to-[#FF9800] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Link>
                  <Link href="/work" className="btn-secondary group">
                    <span className="relative z-10">View Case Studies</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-[#243665] to-[#1F305E] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </Link>
                </motion.div>
                
                {/* Trust indicators */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="flex items-center gap-6 md:gap-8"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#243665] border border-[#FF9800]/20 flex items-center justify-center">
                      <span className="text-[#FF9800] font-bold text-sm">40+</span>
                    </div>
                    <span className="text-sm text-slate-400">Systems Deployed</span>
                  </div>
                  <div className="w-px h-8 bg-white/5" />
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#243665] border border-[#FF9800]/20 flex items-center justify-center">
                      <span className="text-[#FF9800] font-bold text-sm">$12M+</span>
                    </div>
                    <span className="text-sm text-slate-400">Client Impact</span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
            
            {/* Right Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-4 md:mx-0"
            >
              <div className="glass rounded-3xl p-8 md:p-10 lg:p-12 aspect-square flex items-center justify-center relative overflow-hidden">
                <SystemCoreWithOrbits />
                <div className="absolute top-4 left-4 w-12 h-12 border-t border-l border-[#FF9800]/20 rounded-tl-2xl" />
                <div className="absolute bottom-4 right-4 w-12 h-12 border-b border-r border-[#FF9800]/20 rounded-br-2xl" />
              </div>
              
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -bottom-8 -left-4 md:-left-8 surface-raised rounded-2xl p-5 md:p-6 backdrop-blur-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF9800]/20 to-[#FF9800]/5 flex items-center justify-center">
                    <div className="w-4 h-4 bg-[#FF9800] rounded" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">System Uptime</div>
                    <div className="text-lg font-bold text-white">99.97%</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="absolute -top-8 -right-4 md:-right-8 surface-raised rounded-2xl p-5 md:p-6 backdrop-blur-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF9800]/20 to-[#FF9800]/5 flex items-center justify-center">
                    <div className="w-4 h-4 bg-[#FF9800] rounded-full" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Client Retention</div>
                    <div className="text-lg font-bold text-white">96%</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}