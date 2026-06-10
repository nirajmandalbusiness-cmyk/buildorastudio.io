// src/components/svgs/AutomationFlowEngine.tsx - Process visual (Prompt #5)
'use client'

import { motion } from 'framer-motion'

export default function AutomationFlowEngine() {
  const flowPaths = [
    { y1: 70, y2: 85, delay: 0 },
    { y1: 100, y2: 115, delay: 0.3 },
    { y1: 130, y2: 145, delay: 0.6 },
  ];

  return (
    <svg viewBox="0 0 500 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <linearGradient id="flowIn" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FF9800" stopOpacity="0" />
          <stop offset="50%" stopColor="#FF9800" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FF9800" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="flowOut" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FF9800" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#FF9800" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FF9800" stopOpacity="0" />
        </linearGradient>
        <filter id="nodeGlow">
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
      </defs>

      <rect width="500" height="200" fill="transparent" />

      {/* Input nodes */}
      {[
        { x: 60, y: 70 },
        { x: 60, y: 100 },
        { x: 60, y: 130 },
      ].map((node, i) => (
        <motion.g key={`in-${i}`}>
          <circle cx={node.x} cy={node.y} r="7" fill="#1F305E" stroke="#FF9800" strokeWidth="1.5" filter="url(#nodeGlow)" />
          <circle cx={node.x} cy={node.y} r="3" fill="#FF9800" opacity="0.6" />
        </motion.g>
      ))}

      {/* Flow paths (input to processing) */}
      {flowPaths.map((path, i) => (
        <motion.path
          key={`path-in-${i}`}
          d={`M67 ${path.y1} C120 ${path.y1}, 150 85, 190 90`}
          stroke="url(#flowIn)"
          strokeWidth="1.5"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: path.delay, repeat: Infinity }}
        />
      ))}

      {/* Processing node */}
      <motion.rect
        x="195" y="55" width="80" height="90" rx="16"
        fill="#1F305E" stroke="#FF9800" strokeWidth="1.5"
        filter="url(#nodeGlow)"
        animate={{ boxShadow: ['0 0 0px #FF9800', '0 0 20px rgba(255,152,0,0.3)', '0 0 0px #FF9800'] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      
      {/* Processing indicator */}
      <motion.circle
        cx="235" cy="100" r="12" fill="#FF9800" opacity="0.15"
        animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.25, 0.1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <circle cx="235" cy="100" r="6" fill="#FF9800" opacity="0.8" />

      {/* Flow paths (processing to output) */}
      {flowPaths.map((path, i) => (
        <motion.path
          key={`path-out-${i}`}
          d={`M275 ${path.y1 + 15} C330 ${path.y1 + 15}, 360 80, 420 ${path.y1 + 15}`}
          stroke="url(#flowOut)"
          strokeWidth="1.5"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, delay: path.delay + 0.5, repeat: Infinity }}
        />
      ))}

      {/* Output nodes */}
      {[
        { x: 420, y: 85 },
        { x: 420, y: 115 },
        { x: 420, y: 145 },
      ].map((node, i) => (
        <motion.g key={`out-${i}`}>
          <rect x={node.x - 5} y={node.y - 5} width="10" height="10" rx="3" fill="#1F305E" stroke="#FF9800" strokeWidth="1.5" filter="url(#nodeGlow)" />
          <rect x={node.x - 2} y={node.y - 2} width="4" height="4" rx="1" fill="#FF9800" opacity="0.6" />
        </motion.g>
      ))}

      {/* Labels (subtle) */}
      <text x="60" y="165" fill="rgba(255,255,255,0.2)" fontSize="8" fontFamily="system-ui" textAnchor="middle">DATA IN</text>
      <text x="235" y="165" fill="rgba(255,255,255,0.2)" fontSize="8" fontFamily="system-ui" textAnchor="middle">PROCESSING</text>
      <text x="420" y="165" fill="rgba(255,255,255,0.2)" fontSize="8" fontFamily="system-ui" textAnchor="middle">OUTPUT</text>
    </svg>
  );
}