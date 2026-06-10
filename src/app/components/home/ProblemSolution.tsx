// src/components/home/ProblemSolution.tsx - With proper spacing
'use client'

import { motion } from 'framer-motion'
import AutomationFlowEngine from '@/app/components/svgs/AutomationFlowEngine'

const challenges = [
    {
        id: '01',
        problem: 'Operations break under growth pressure',
        solution: 'Systems engineered to handle 10x transaction volume without performance degradation',
        impact: 'Scale without operational chaos'
    },
    {
        id: '02',
        problem: 'Manual processes consume your best talent',
        solution: 'Intelligent automation that eliminates 85% of routine operational tasks',
        impact: 'Team focused on strategy, not data entry'
    },
    {
        id: '03',
        problem: 'Disconnected tools create blind spots',
        solution: 'Unified platforms providing real-time visibility across your entire operation',
        impact: 'Decisions backed by complete data'
    }
]

export default function ProblemSolution() {
    return (
        <section className="section bg-[#1A2850]">
            <div className="container-wide relative">
                {/* Background */}
                <div className="absolute inset-0 bg-grid opacity-20" />
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-glow-orb before:top-0 before:right-0"
                    style={{ animation: 'pulseGlow 4s ease-in-out infinite' }} />

                <div className="relative">
                    {/* Section header */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        className="section-header"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="accent-line" />
                            <span className="label text-[#FF9800]">Why Companies Choose Us</span>
                        </div>
                        <h2 className="heading-lg text-white mb-6">
                            We solve what
                            <br />
                            <span className="text-gradient">slows you down</span>
                        </h2>
                        <p className="body-lg max-w-2xl">
                            Every system we engineer addresses a specific operational bottleneck
                            that's limiting your growth.
                        </p>
                    </motion.div>

                    {/* Challenge cards */}
                    <div className="grid lg:grid-cols-3 gap-6 md:gap-8 mb-16 lg:mb-20">
                        {challenges.map((item, i) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="card group p-6 md:p-8 lg:p-10"
                            >
                                <div className="text-6xl font-bold text-white/5 mb-6 group-hover:text-[#FF9800]/10 transition-colors duration-500">
                                    {item.id}
                                </div>

                                <div className="mb-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center">
                                            <div className="w-2 h-2 rounded-full bg-red-400" />
                                        </div>
                                        <span className="text-xs font-medium text-red-400 uppercase tracking-wider">Challenge</span>
                                    </div>
                                    <p className="text-slate-300 font-medium leading-relaxed">{item.problem}</p>
                                </div>

                                <div className="w-full h-px bg-gradient-to-r from-[#FF9800]/20 via-[#FF9800]/10 to-transparent mb-6" />

                                <div className="mb-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="w-5 h-5 rounded-full bg-[#FF9800]/10 flex items-center justify-center">
                                            <div className="w-2 h-2 rounded-full bg-[#FF9800]" />
                                        </div>
                                        <span className="text-xs font-medium text-[#FF9800] uppercase tracking-wider">Solution</span>
                                    </div>
                                    <p className="text-slate-400 text-sm leading-relaxed">{item.solution}</p>
                                </div>

                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF9800]/5 border border-[#FF9800]/10">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#FF9800]" />
                                    <span className="text-xs text-[#FF9800] font-medium">{item.impact}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Visual separator */}
                    <motion.div
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="glass rounded-2xl p-6 md:p-8 lg:p-10 overflow-hidden mx-0 md:mx-4"
                    >
                        <AutomationFlowEngine />
                    </motion.div>
                </div>
            </div>
        </section>
    )
}