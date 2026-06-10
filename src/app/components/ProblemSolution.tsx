// src/components/ProblemSolution.tsx
'use client'

import { motion } from 'framer-motion'

const problems = [
  {
    title: 'Manual Work Overload',
    description: 'Your team spends hours on repetitive tasks that could be automated, leading to burnout and errors.'
  },
  {
    title: 'Scaling Bottlenecks',
    description: 'Current systems can\'t handle growth, creating operational chaos and customer frustration.'
  },
  {
    title: 'Data Fragmentation',
    description: 'Information scattered across tools prevents clear decision-making and slows response time.'
  }
]

const solutions = [
  {
    title: 'Intelligent Automation',
    description: 'Custom automation systems that handle repetitive work with precision, freeing your team for strategic tasks.'
  },
  {
    title: 'Scalable Architecture',
    description: 'Future-proof systems designed to grow with your business without breaking or slowing down.'
  },
  {
    title: 'Unified Dashboards',
    description: 'Centralized platforms that bring all your data together for real-time insights and faster decisions.'
  }
]

export default function ProblemSolution() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <motion.h2
          className="text-4xl lg:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Problems We Solve
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Problems */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-8 text-text-secondary">The Challenges</h3>
            <div className="space-y-4">
              {problems.map((problem, index) => (
                <motion.div
                  key={problem.title}
                  className="card bg-red-500/5 border-red-500/10"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <h4 className="font-semibold mb-2">{problem.title}</h4>
                  <p className="text-text-secondary text-sm">{problem.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Solutions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-8 text-gradient">Our Solutions</h3>
            <div className="space-y-4">
              {solutions.map((solution, index) => (
                <motion.div
                  key={solution.title}
                  className="card bg-accent/5 border-accent/10"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <h4 className="font-semibold mb-2">{solution.title}</h4>
                  <p className="text-text-secondary text-sm">{solution.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}