// src/components/about/AboutContent.tsx
'use client'

import { motion } from 'framer-motion'

export default function AboutContent() {
  return (
    <section className="pb-24">
      <div className="container-narrow">
        <div className="space-y-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-bold text-slate-200">We're not a dev shop</h2>
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                Buildora exists because most software development companies don't understand business operations. 
                They write code. We engineer systems that transform how companies operate.
              </p>
              <p>
                Our team combines software architecture expertise with deep operational knowledge. 
                We don't just build what you ask for—we identify what your business actually needs to scale.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-bold text-slate-200">How we're different</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Business-first engineering',
                  description: 'Every technical decision is evaluated against business impact, not technology trends.'
                },
                {
                  title: 'Long-term partnership',
                  description: 'We stay engaged after deployment. Systems need to evolve with your business.'
                },
                {
                  title: 'No junior teams',
                  description: 'Senior engineers work directly on your project. No passing work to inexperienced developers.'
                },
                {
                  title: 'Outcome pricing',
                  description: 'We structure engagements around business value delivered, not hours billed.'
                }
              ].map((item) => (
                <div key={item.title} className="surface-card p-6">
                  <h3 className="font-semibold text-slate-200 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center surface-card p-12"
          >
            <h2 className="text-2xl font-bold text-slate-200 mb-4">Ready to discuss your project?</h2>
            <p className="text-slate-400 mb-6">Tell us what's slowing your business down.</p>
            <a
              href="/contact"
              className="inline-flex items-center px-6 py-3 text-sm font-medium text-slate-900 
                         bg-cyan-500 rounded-xl hover:shadow-[0_0_24px_-4px_rgba(6,182,212,0.4)]
                         transition-all duration-300"
            >
              Start the conversation
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}