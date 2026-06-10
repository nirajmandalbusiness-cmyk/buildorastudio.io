// src/components/contact/ContactForm.tsx
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ContactForm() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
  }

  return (
    <section className="pb-24">
      <div className="container-narrow">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="surface-card p-8 lg:p-12 space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Name</label>
              <input
                type="text"
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="w-full px-4 py-3 bg-[#060912] border border-white/[0.08] rounded-xl 
                           text-slate-200 placeholder:text-slate-600 focus:border-cyan-500/30 
                           focus:outline-none transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Email</label>
              <input
                type="email"
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className="w-full px-4 py-3 bg-[#060912] border border-white/[0.08] rounded-xl 
                           text-slate-200 placeholder:text-slate-600 focus:border-cyan-500/30 
                           focus:outline-none transition-colors"
                placeholder="you@company.com"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">Company</label>
            <input
              type="text"
              value={formState.company}
              onChange={(e) => setFormState({ ...formState, company: e.target.value })}
              className="w-full px-4 py-3 bg-[#060912] border border-white/[0.08] rounded-xl 
                         text-slate-200 placeholder:text-slate-600 focus:border-cyan-500/30 
                         focus:outline-none transition-colors"
              placeholder="Company name"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">
              What's slowing your business down?
            </label>
            <textarea
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              rows={5}
              className="w-full px-4 py-3 bg-[#060912] border border-white/[0.08] rounded-xl 
                         text-slate-200 placeholder:text-slate-600 focus:border-cyan-500/30 
                         focus:outline-none transition-colors resize-none"
              placeholder="Describe your operational challenges..."
            />
          </div>
          
          <button
            type="submit"
            className="w-full px-6 py-4 text-sm font-medium text-slate-900 
                       bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-xl
                       hover:shadow-[0_0_32px_-4px_rgba(6,182,212,0.4)]
                       transition-all duration-300"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  )
}