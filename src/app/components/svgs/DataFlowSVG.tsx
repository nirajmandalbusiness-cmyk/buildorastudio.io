// src/components/svgs/DataFlowSVG.tsx (Fully animated with Framer Motion)
'use client'

import { motion } from 'framer-motion'

export default function DataFlowSVG() {
  return (
    <svg 
      viewBox="0 0 600 400" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className="w-full h-auto"
    >
      <defs>
        <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(6, 182, 212, 0.1)" strokeWidth="0.5"/>
        </pattern>
        <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.8"/>
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8"/>
        </linearGradient>
        <linearGradient id="lineGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#06B6D4" stopOpacity="0"/>
          <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.8"/>
          <stop offset="100%" stopColor="#06B6D4" stopOpacity="0"/>
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <rect width="600" height="400" fill="url(#grid)" />
      
      {/* Animated Data Lines */}
      <motion.line
        x1="100" y1="150" x2="300" y2="100"
        stroke="url(#lineGrad1)" strokeWidth="2"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      
      <motion.line
        x1="300" y1="100" x2="500" y2="200"
        stroke="url(#lineGrad1)" strokeWidth="2"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut", delay: 0.3 }}
      />
      
      <motion.line
        x1="100" y1="150" x2="500" y2="200"
        stroke="url(#accentGrad)" strokeWidth="1"
        strokeDasharray="3,3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 1, delay: 1 }}
      />
      
      {/* Network Nodes */}
      {[
        { cx: 100, cy: 150, r: 8, delay: 0 },
        { cx: 300, cy: 100, r: 12, delay: 0.2 },
        { cx: 500, cy: 200, r: 8, delay: 0.4 },
        { cx: 250, cy: 300, r: 6, delay: 0.6 },
        { cx: 400, cy: 300, r: 6, delay: 0.8 },
      ].map((node, i) => (
        <motion.g key={i} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: node.delay, type: "spring", stiffness: 300 }}>
          <circle cx={node.cx} cy={node.cy} r={node.r} fill="#0B0F17" stroke="#06B6D4" strokeWidth="2" filter="url(#glow)"/>
          <circle cx={node.cx} cy={node.cy} r={node.r/2} fill="#06B6D4" opacity="0.5"/>
        </motion.g>
      ))}
      
      {/* Dashboard Mock */}
      <motion.rect
        x="150" y="250" width="300" height="120" rx="12"
        fill="rgba(17, 24, 39, 0.8)" stroke="rgba(6, 182, 212, 0.15)" strokeWidth="1"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      />
      
      {/* Chart Bars */}
      {[
        { x: 180, height: 40 },
        { x: 210, height: 70 },
        { x: 240, height: 50 },
        { x: 270, height: 80 },
        { x: 300, height: 60 },
        { x: 330, height: 90 },
        { x: 360, height: 45 },
        { x: 390, height: 75 },
      ].map((bar, i) => (
        <motion.rect
          key={i}
          x={bar.x} y={370 - bar.height} width="20" height={bar.height} rx="4"
          fill="url(#accentGrad)" opacity="0.6"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ delay: 0.8 + i * 0.05, duration: 0.4, type: "spring" }}
          style={{ transformOrigin: "bottom" }}
        />
      ))}
    </svg>
  )
}