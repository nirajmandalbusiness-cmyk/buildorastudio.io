// src/components/work/CaseStudyDetail.tsx
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { HiArrowLeft } from 'react-icons/hi'
import NetworkConsciousness from '@/app/components/svgs/NetworkConsciousness'

interface CaseStudy {
  title: string
  client: string
  duration: string
  problem: string
  solution: string
  impact: { metric: string; label: string }[]
  techStack: string[]
  testimonial: {
    quote: string
    author: string
    company: string
  }
}

export default function CaseStudyDetail({ study }: { study: CaseStudy }) {
  return (
    <article className="pt-32 pb-24">
      <div className="container-narrow">
        <Link 
          href="/work" 
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300 transition-colors mb-12"
        >
          <HiArrowLeft /> Back to all work
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-wrap gap-4 text-sm text-slate-500 mb-6">
            <span>{study.client}</span>
            <span>·</span>
            <span>{study.duration}</span>
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-8">
            {study.title}
          </h1>

          <div className="surface-card p-8 mb-16">
            <NetworkConsciousness />
          </div>

          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            <div>
              <h2 className="text-lg font-semibold text-cyan-400 mb-4">The Problem</h2>
              <p className="text-slate-400 leading-relaxed">{study.problem}</p>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-cyan-400 mb-4">Our Solution</h2>
              <p className="text-slate-400 leading-relaxed">{study.solution}</p>
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-lg font-semibold text-slate-200 mb-8">Impact</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {study.impact.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="surface-card p-6 text-center"
                >
                  <div className="text-3xl font-bold text-cyan-400 mb-2">{item.metric}</div>
                  <div className="text-sm text-slate-500">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-lg font-semibold text-slate-200 mb-4">Technology Stack</h2>
            <div className="flex flex-wrap gap-2">
              {study.techStack.map((tech) => (
                <span key={tech} className="px-3 py-1.5 text-sm bg-cyan-500/5 border border-cyan-500/10 rounded-full text-cyan-400">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <blockquote className="border-l-2 border-cyan-500/30 pl-6">
            <p className="text-lg text-slate-300 italic mb-4">"{study.testimonial.quote}"</p>
            <footer className="text-sm">
              <span className="text-slate-300 font-medium">{study.testimonial.author}</span>
              <span className="text-slate-600"> — {study.testimonial.company}</span>
            </footer>
          </blockquote>
        </motion.div>
      </div>
    </article>
  )
}