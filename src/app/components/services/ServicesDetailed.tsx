// src/components/services/ServicesDetailed.tsx
'use client'

import { motion } from 'framer-motion'
import SystemCoreWithOrbits from '@/app/components/svgs/SystemCoreWithOrbits'

const services = [
  {
    title: 'Business Automation Systems',
    description: 'Custom platforms that eliminate manual work and create predictable, efficient operations.',
    deliverables: ['Workflow automation', 'Process orchestration', 'Integration middleware', 'Automated reporting'],
    ideal: 'Companies with 50+ employees experiencing operational bottlenecks'
  },
  {
    title: 'Custom SaaS Platforms',
    description: 'Scalable software products designed for your specific market and business model.',
    deliverables: ['Multi-tenant architecture', 'Subscription management', 'API development', 'White-label solutions'],
    ideal: 'Businesses launching or scaling a software product'
  },
  {
    title: 'Internal Tools & Dashboards',
    description: 'Centralized systems providing real-time visibility and control across operations.',
    deliverables: ['Admin panels', 'Analytics dashboards', 'Operations centers', 'Data unification'],
    ideal: 'Teams managing complex operations across multiple tools'
  },
  {
    title: 'AI-Powered Workflows',
    description: 'Intelligent systems using machine learning to optimize decisions and predictions.',
    deliverables: ['Predictive analytics', 'Smart routing', 'Anomaly detection', 'Automated decision engines'],
    ideal: 'Data-rich environments where pattern recognition adds value'
  }
]

export default function ServicesDetailed() {
  return (
    <section className="pb-24">
      <div className="container-wide">
        <div className="space-y-12">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="surface-card p-8 lg:p-12"
            >
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <h2 className="text-2xl font-bold text-slate-200 mb-4">{service.title}</h2>
                  <p className="text-slate-400 mb-6">{service.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {service.deliverables.map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-slate-500">
                        <div className="w-1 h-1 bg-cyan-500 rounded-full" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="surface-card p-6 bg-[#060912]">
                  <p className="text-xs text-slate-600 uppercase tracking-wider mb-2">Best for</p>
                  <p className="text-sm text-slate-400">{service.ideal}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}