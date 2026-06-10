// src/components/home/FeaturedWork.tsx - Updated with proper spacing
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { HiArrowRight } from 'react-icons/hi'
import SystemCoreWithOrbits from '@/app/components/svgs/SystemCoreWithOrbits'

const featuredWork = [
  {
    slug: 'retail-inventory-system',
    category: 'Business Automation',
    title: 'Inventory Intelligence Platform',
    description: 'Real-time tracking and predictive analytics system deployed across 120+ retail locations.',
    metrics: [
      { value: '87%', label: 'Loss Reduction' },
      { value: '94%', label: 'Fewer Stockouts' },
      { value: '$1.8M', label: 'Annual Savings' }
    ],
    gradient: 'from-[#FF9800]/20 to-[#FFB74D]/5'
  },
  {
    slug: 'hr-management-platform',
    category: 'Internal Tools',
    title: 'HR Operations Platform',
    description: 'Unified system automating the complete employee lifecycle for 2,500+ workforce.',
    metrics: [
      { value: '85%', label: 'Less Manual Work' },
      { value: '2 Days', label: 'Onboarding Time' },
      { value: '99.7%', label: 'Compliance Rate' }
    ],
    gradient: 'from-[#FFB74D]/20 to-[#FF9800]/5'
  },
  {
    slug: 'ecommerce-automation',
    category: 'SaaS Development',
    title: 'E-Commerce Operations Hub',
    description: 'Centralized dashboard with AI routing for $15M+ direct-to-consumer brand.',
    metrics: [
      { value: '94%', label: 'Faster Processing' },
      { value: '3,500+', label: 'Daily Orders' },
      { value: '4 Months', label: 'Full ROI' }
    ],
    gradient: 'from-[#FF9800]/15 to-[#FFB74D]/5'
  }
]

export default function FeaturedWork() {
  return (
    <section className="section bg-[#1F305E]">
      <div className="container-wide">
        {/* Section header */}
        <div className="flex items-end justify-between section-header">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="accent-line" />
              <span className="label text-[#FF9800]">
                Case Studies
              </span>
            </div>
            <h2 className="heading-lg text-white mb-4">
              Systems we've
              <br />
              <span className="text-gradient">engineered</span>
            </h2>
            <p className="body-lg">
              Outcomes measured in business impact, not lines of code.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/work"
              className="btn-secondary group hidden lg:inline-flex"
            >
              <span>View All Projects</span>
              <HiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Featured cards */}
        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          {featuredWork.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
            >
              <Link href={`/work/${project.slug}`} className="block group h-full">
                <div className="card overflow-hidden h-full flex flex-col">
                  {/* Illustration */}
                  <div className={`relative aspect-[4/3] bg-gradient-to-br ${project.gradient} flex items-center justify-center p-6 md:p-8 overflow-hidden`}>
                    <SystemCoreWithOrbits />

                    {/* Category badge */}
                    <div className="absolute top-4 left-4">
                      <span className="badge-primary">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-8 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#FF9800] transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed mb-6 flex-1">
                      {project.description}
                    </p>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-3 md:gap-4 pt-6 border-t border-white/[0.06]">
                      {project.metrics.map((metric) => (
                        <div key={metric.label} className="text-center">
                          <div className="text-lg md:text-xl font-bold text-[#FF9800] mb-1">
                            {metric.value}
                          </div>
                          <div className="text-[10px] md:text-[11px] text-slate-500 leading-tight">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center lg:hidden"
        >
          <Link href="/work" className="btn-primary inline-flex">
            View All Projects
            <HiArrowRight className="ml-2" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}