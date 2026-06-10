// src/components/home/ServiceOverview.tsx - Services preview
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { HiArrowRight } from 'react-icons/hi'
import DataIntelligenceOrb from '@/app/components/svgs/DataIntelligenceOrb'

const services = [
  {
    title: 'Business Automation Systems',
    description: 'Custom platforms that eliminate manual work and create predictable, efficient operations.',
  },
  {
    title: 'Custom SaaS Platforms',
    description: 'Scalable software products designed for your specific market and business model.',
  },
  {
    title: 'Internal Tools & Dashboards',
    description: 'Centralized systems providing real-time visibility and control across operations.',
  },
  {
    title: 'AI-Powered Workflows',
    description: 'Intelligent systems using machine learning to optimize decisions and predictions.',
  },
]

export default function ServiceOverview() {
  return (
    <section className="section bg-[#1F305E]">
      <div className="container-wide">
        <div className="flex items-end justify-between mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="accent-line" />
              <span className="label text-[#FF9800]">Expertise</span>
            </div>
            <h2 className="heading-lg text-white">
              What we <span className="text-gradient">engineer</span>
            </h2>
          </motion.div>
          <Link href="/services" className="btn-ghost group hidden lg:inline-flex">
            View all services
            <HiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card p-6 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-xl bg-[#FF9800]/5 flex items-center justify-center mb-4 group-hover:bg-[#FF9800]/10 transition-colors">
                <DataIntelligenceOrb />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#FF9800] transition-colors">
                {service.title}
              </h3>
              <p className="body-sm">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}