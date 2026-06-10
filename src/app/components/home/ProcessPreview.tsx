// src/components/home/ProcessPreview.tsx - Updated with brand colors and spacing
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { HiArrowRight } from 'react-icons/hi'
import AutomationFlowEngine from '@/app/components/svgs/AutomationFlowEngine'

const steps = [
  {
    phase: '01',
    title: 'Deep Discovery',
    desc: 'We embed with your team to understand operations, bottlenecks, and opportunities before writing a single line of code.',
    details: ['Stakeholder interviews', 'Process mapping', 'Impact analysis']
  },
  {
    phase: '02',
    title: 'System Architecture',
    desc: 'Detailed blueprint of your system including data models, integrations, and scalability plan.',
    details: ['Architecture design', 'Data schema', 'Integration plan']
  },
  {
    phase: '03',
    title: 'Iterative Development',
    desc: 'Two-week cycles with working software at every milestone. Your feedback shapes the system.',
    details: ['Sprint development', 'Weekly demos', 'Progress reviews']
  },
  {
    phase: '04',
    title: 'Deployment & Evolution',
    desc: 'Phased rollout with monitoring, training, and continuous optimization as your business scales.',
    details: ['Phased rollout', 'Team training', 'Ongoing support']
  }
]

export default function ProcessPreview() {
  return (
    <section className="section bg-[#1A2850] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dots opacity-10" />

      <div className="container-wide relative">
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
                Our Methodology
              </span>
            </div>
            <h2 className="heading-lg text-white mb-4">
              How we
              <br />
              <span className="text-gradient">engineer systems</span>
            </h2>
            <p className="body-lg">
              A proven framework refined across 40+ enterprise deployments.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/process"
              className="btn-ghost group hidden lg:inline-flex"
            >
              <span>View full process</span>
              <HiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Process grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
          {steps.map((step, i) => (
            <motion.div
              key={step.phase}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card group p-6 md:p-8 relative"
            >
              {/* Phase number */}
              <div className="text-5xl md:text-6xl font-bold text-white mb-6 group-hover:text-[#FF9800] transition-colors duration-500">
                {step.phase}
              </div>

              {/* Arrow connector (desktop only) */}
              {i < 3 && (
                <div className="hidden lg:block absolute top-12 -right-4 z-10">
                  <div className="w-8 h-8 rounded-full bg-[#1A2850] border border-[#FF9800]/10 flex items-center justify-center">
                    <HiArrowRight className="text-[#FF9800]/40 text-sm" />
                  </div>
                </div>
              )}

              {/* Content */}
              <h3 className="text-lg font-bold text-white mb-3 group-hover:text-[#FF9800] transition-colors duration-300">
                {step.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                {step.desc}
              </p>

              {/* Detail tags */}
              <div className="flex flex-wrap gap-2">
                {step.details.map((detail) => (
                  <span
                    key={detail}
                    className="tag"
                  >
                    {detail}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Visual divider */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="card p-6 md:p-8 lg:p-10 mx-0 md:mx-4"
        >
          <AutomationFlowEngine />
        </motion.div>

        {/* Mobile CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center lg:hidden"
        >
          <Link href="/process" className="btn-secondary inline-flex group">
            <span>View full process</span>
            <HiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}