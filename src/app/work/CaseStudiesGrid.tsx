// src/components/work/CaseStudiesGrid.tsx - Premium work listing
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import SystemCoreWithOrbits from '@/app/components/svgs/SystemCoreWithOrbits'
import AutomationFlowEngine from '@/app/components/svgs/AutomationFlowEngine'
import NetworkConsciousness from '@/app/components/svgs/NetworkConsciousness'

const caseStudies = [
  {
    slug: 'retail-inventory-system',
    category: 'Business Automation',
    title: 'Inventory Intelligence System',
    client: 'National Retail Chain',
    description: 'Real-time inventory platform with predictive reordering algorithms deployed across 120+ locations.',
    tech: ['Node.js', 'PostgreSQL', 'React', 'AWS IoT'],
    metrics: [
      { value: '87%', label: 'Loss Reduction' },
      { value: '$1.8M', label: 'Annual Savings' }
    ],
    illustration: SystemCoreWithOrbits
  },
  {
    slug: 'hr-management-platform',
    category: 'Internal Tools',
    title: 'Enterprise HR Platform',
    client: 'Technology Company',
    description: 'Unified HR operations platform automating complete employee lifecycle for 2,500+ workforce.',
    tech: ['Next.js', 'PostgreSQL', 'Redis', 'Docker'],
    metrics: [
      { value: '85%', label: 'Less Manual Work' },
      { value: '$940K', label: 'Annual Savings' }
    ],
    illustration: AutomationFlowEngine
  },
  {
    slug: 'ecommerce-automation',
    category: 'SaaS Development',
    title: 'E-Commerce Operations Hub',
    client: 'D2C Commerce Brand',
    description: 'Centralized dashboard with AI-powered order routing for $15M+ revenue brand.',
    tech: ['Next.js', 'Node.js', 'MongoDB', 'Redis'],
    metrics: [
      { value: '94%', label: 'Faster Processing' },
      { value: '4 Months', label: 'Full ROI' }
    ],
    illustration: NetworkConsciousness
  }
]

export default function CaseStudiesGrid() {
  return (
    <section className="pb-32 bg-[#1F305E]">
      <div className="container-brand">
        {/* Filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-3 mb-16"
        >
          {['All Projects', 'Business Automation', 'Internal Tools', 'SaaS Development'].map((filter) => (
            <button
              key={filter}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                ${filter === 'All Projects' 
                  ? 'bg-[#FF9800] text-white' 
                  : 'glass-premium text-slate-400 hover:text-white'
                }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="space-y-8">
          {caseStudies.map((study, i) => (
            <motion.div
              key={study.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/work/${study.slug}`} className="block group">
                <div className="card-premium overflow-hidden">
                  <div className="grid lg:grid-cols-5">
                    {/* Illustration */}
                    <div className="lg:col-span-2 bg-gradient-to-br from-[#FF9800]/5 to-transparent p-8 flex items-center justify-center">
                      <study.illustration />
                    </div>
                    
                    {/* Content */}
                    <div className="lg:col-span-3 p-8 lg:p-12 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-xs font-medium text-[#FF9800] tracking-wider uppercase">
                          {study.category}
                        </span>
                        <span className="text-slate-600">·</span>
                        <span className="text-xs text-slate-500">{study.client}</span>
                      </div>
                      
                      <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-[#FF9800] transition-colors">
                        {study.title}
                      </h3>
                      
                      <p className="text-slate-400 leading-relaxed mb-6">
                        {study.description}
                      </p>
                      
                      {/* Tech stack */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {study.tech.map((t) => (
                          <span key={t} className="px-3 py-1 text-xs bg-[#FF9800]/5 border border-[#FF9800]/10 rounded-full text-[#FFB74D]">
                            {t}
                          </span>
                        ))}
                      </div>
                      
                      {/* Metrics */}
                      <div className="flex gap-8">
                        {study.metrics.map((metric) => (
                          <div key={metric.label} className="flex items-center gap-3">
                            <div className="text-2xl font-bold text-[#FF9800]">{metric.value}</div>
                            <div className="text-xs text-slate-500">{metric.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}