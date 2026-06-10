// src/components/Services.tsx
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiX } from 'react-icons/hi'

const services = [
  {
    title: 'Business Automation Systems',
    description: 'Custom automation solutions that eliminate repetitive work and streamline operations.',
    useCases: ['Invoice Processing', 'Inventory Management', 'Customer Communication'],
    example: 'Automated invoice processing system handling 10,000+ invoices monthly with 99.9% accuracy.'
  },
  {
    title: 'Custom SaaS Platforms',
    description: 'Scalable software platforms designed for your specific business model and market needs.',
    useCases: ['B2B Marketplaces', 'SaaS Products', 'Platform Solutions'],
    example: 'Multi-tenant SaaS platform serving 500+ enterprise clients with custom workflows.'
  },
  {
    title: 'Internal Tools & Dashboards',
    description: 'Centralized systems that give your team real-time visibility and control over operations.',
    useCases: ['Analytics Dashboards', 'Admin Panels', 'Operations Centers'],
    example: 'Real-time operations dashboard unifying data from 15 different sources.'
  },
  {
    title: 'Mobile App Development',
    description: 'Native and cross-platform applications that extend your systems to mobile devices.',
    useCases: ['Field Operations', 'Customer Apps', 'Team Tools'],
    example: 'Field service app connecting 2,000+ technicians with real-time dispatch and inventory.'
  },
  {
    title: 'AI-Powered Workflows',
    description: 'Intelligent systems that learn from your data to optimize decision-making and predictions.',
    useCases: ['Predictive Analytics', 'Smart Routing', 'Automated Decisions'],
    example: 'AI routing system reducing delivery times by 34% through real-time optimization.'
  }
]

export default function Services() {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null)

  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">What We Build</h2>
          <p className="text-text-secondary text-lg">
            Outcome-focused systems, not just code.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="card card-hover cursor-pointer group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              onClick={() => setSelectedService(service)}
            >
              <h3 className="text-lg font-bold mb-2 group-hover:text-accent transition-colors">
                {service.title}
              </h3>
              <p className="text-text-secondary text-sm">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedService && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              className="relative bg-surface rounded-2xl border border-white/10 p-8 max-w-lg w-full"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 text-text-secondary hover:text-white transition-colors"
              >
                <HiX className="w-5 h-5" />
              </button>

              <h2 className="text-2xl font-bold mb-4">{selectedService.title}</h2>
              <p className="text-text-secondary mb-6">{selectedService.description}</p>
              
              <div className="mb-6">
                <h3 className="text-sm text-text-muted mb-2">Common Use Cases</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedService.useCases.map((useCase) => (
                    <span
                      key={useCase}
                      className="px-3 py-1 bg-accent/10 rounded-full text-sm"
                    >
                      {useCase}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="pt-4 border-t border-white/10">
                <h3 className="text-sm text-text-muted mb-2">Example</h3>
                <p className="text-sm font-medium">{selectedService.example}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}