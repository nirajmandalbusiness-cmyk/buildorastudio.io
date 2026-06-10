// src/components/process/ProcessDetailed.tsx
'use client'

import { motion } from 'framer-motion'

const phases = [
  {
    phase: '01',
    title: 'Deep Discovery',
    duration: '1-2 weeks',
    description: 'We embed with your team to understand your operations, not just your requirements. We identify where systems create the most business impact.',
    activities: ['Stakeholder interviews', 'Process mapping', 'Technical audit', 'Impact analysis']
  },
  {
    phase: '02',
    title: 'System Architecture',
    duration: '2-4 weeks',
    description: 'We design the system architecture, data models, and integration strategy. You get a detailed blueprint before any code is written.',
    activities: ['Architecture design', 'Data modeling', 'Integration planning', 'Technical specification']
  },
  {
    phase: '03',
    title: 'Iterative Development',
    duration: '8-16 weeks',
    description: 'We build in 2-week cycles, showing working software at each milestone. Your feedback shapes the system as it evolves.',
    activities: ['Sprint development', 'Weekly demos', 'Continuous testing', 'Progress reviews']
  },
  {
    phase: '04',
    title: 'Deployment & Evolution',
    duration: 'Ongoing',
    description: 'Launch with confidence, then continuously optimize. We stay engaged to ensure the system adapts as your business grows.',
    activities: ['Phased rollout', 'Performance monitoring', 'Team training', 'Continuous improvement']
  }
]

export default function ProcessDetailed() {
  return (
    <section className="pb-24">
      <div className="container-narrow">
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/20 via-cyan-500/10 to-transparent hidden md:block" />
          
          <div className="space-y-16">
            {phases.map((phase, i) => (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-1 w-10 h-10 rounded-full bg-[#0A0F18] border border-cyan-500/20 flex items-center justify-center">
                  <span className="text-xs font-bold text-cyan-400">{phase.phase}</span>
                </div>
                
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-xl font-bold text-slate-200">{phase.title}</h3>
                    <span className="text-xs text-slate-600">{phase.duration}</span>
                  </div>
                  <p className="text-slate-400 mb-4">{phase.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {phase.activities.map((activity) => (
                      <span key={activity} className="px-3 py-1 text-xs bg-white/[0.02] border border-white/[0.04] rounded-full text-slate-500">
                        {activity}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}