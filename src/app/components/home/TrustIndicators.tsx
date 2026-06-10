// src/components/home/TrustIndicators.tsx - With proper spacing
'use client'

import { motion } from 'framer-motion'

const capabilities = [
    'Enterprise Software Engineering',
    'Business Process Automation',
    'Custom SaaS Platforms',
    'Internal Tools & Dashboards',
    'AI-Powered Workflows',
]

export default function TrustIndicators() {
    return (
        <section className="border-y border-white/[0.04] bg-[#1A2850]">
            <div className="container-wide">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="py-8 md:py-10 flex flex-wrap justify-center gap-x-8 md:gap-x-14 gap-y-4"
                >
                    {capabilities.map((item, i) => (
                        <motion.span
                            key={item}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            className="text-sm font-medium text-slate-400 hover:text-[#FF9800] transition-colors cursor-default px-2"
                        >
                            {item}
                        </motion.span>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}