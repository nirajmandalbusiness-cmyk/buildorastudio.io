// src/components/svgs/AutomationPipelineSVG.tsx (For Trust Strip section)
'use client'

import { motion } from 'framer-motion'

export default function AutomationPipelineSVG() {
  return (
    <svg viewBox="0 0 800 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
      <defs>
        <linearGradient id="pipeline" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.3"/>
          <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.8"/>
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.3"/>
        </linearGradient>
      </defs>
      
      {/* Pipeline line */}
      <motion.line
        x1="100" y1="100" x2="700" y2="100"
        stroke="url(#pipeline)" strokeWidth="3"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        transition={{ duration: 2 }}
      />
      
      {/* Process nodes */}
      {[200, 350, 500, 650].map((x, i) => (
        <motion.g
          key={i}
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ delay: i * 0.3, type: "spring" }}
        >
          <rect x={x - 20} y={70} width={40} height={60} rx={8} fill="#0B0F17" stroke="#06B6D4" strokeWidth="1.5"/>
          <circle cx={x} cy={100} r="4" fill="#06B6D4"/>
        </motion.g>
      ))}
    </svg>
  )
}