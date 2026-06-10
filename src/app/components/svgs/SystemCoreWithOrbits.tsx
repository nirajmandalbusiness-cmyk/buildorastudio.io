// src/components/svgs/SystemCoreWithOrbits.tsx - Main hero visual (Prompt #4)
'use client'

import { motion } from 'framer-motion'

export default function SystemCoreWithOrbits() {
  const orbModules = [
    { angle: 0, dist: 95, size: 10, delay: 0 },
    { angle: 72, dist: 95, size: 10, delay: 0.2 },
    { angle: 144, dist: 95, size: 10, delay: 0.4 },
    { angle: 216, dist: 95, size: 10, delay: 0.6 },
    { angle: 288, dist: 95, size: 10, delay: 0.8 },
  ];

  const outerModules = [
    { angle: 36, dist: 150, size: 7, delay: 0.1 },
    { angle: 108, dist: 150, size: 7, delay: 0.3 },
    { angle: 180, dist: 150, size: 7, delay: 0.5 },
    { angle: 252, dist: 150, size: 7, delay: 0.7 },
    { angle: 324, dist: 150, size: 7, delay: 0.9 },
  ];

  return (
    <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="coreGlow" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#FF9800" stopOpacity="0.4" />
          <stop offset="40%" stopColor="#FF9800" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#FF9800" stopOpacity="0" />
        </radialGradient>
        
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="softGlow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background grid */}
      <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
        <circle cx="20" cy="20" r="0.5" fill="rgba(255,152,0,0.08)" />
      </pattern>
      <rect width="600" height="600" fill="url(#grid)" />

      {/* Core glow */}
      <circle cx="300" cy="300" r="140" fill="url(#coreGlow)" className="animate-pulse-glow" />

      {/* Orbit rings */}
      {[60, 100, 140].map((r, i) => (
        <motion.circle
          key={i}
          cx="300" cy="300" r={r}
          stroke="rgba(255,152,0,0.1)"
          strokeWidth="0.5"
          fill="none"
          strokeDasharray="3 6"
          animate={{ rotate: 360 }}
          transition={{ duration: 25 + i * 8, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: '300px 300px' }}
        />
      ))}

      {/* Core node */}
      <motion.circle
        cx="300" cy="300" r="20"
        fill="#1F305E"
        stroke="#FF9800"
        strokeWidth="2"
        filter="url(#glow)"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <circle cx="300" cy="300" r="8" fill="#FF9800" opacity="0.9" />
      <circle cx="300" cy="300" r="3" fill="#fff" opacity="0.6" />

      {/* Orbiting modules */}
      {orbModules.map((m, i) => {
        const cx = 300 + m.dist * Math.cos((m.angle * Math.PI) / 180);
        const cy = 300 + m.dist * Math.sin((m.angle * Math.PI) / 180);
        return (
          <motion.g key={`orb-${i}`}>
            <line x1="300" y1="300" x2={cx} y2={cy} stroke="rgba(255,152,0,0.15)" strokeWidth="0.5" />
            <motion.circle
              cx={cx} cy={cy} r={m.size}
              fill="#1F305E"
              stroke="#FF9800"
              strokeWidth="1.5"
              filter="url(#softGlow)"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, delay: m.delay, repeat: Infinity }}
            />
            <circle cx={cx} cy={cy} r={m.size * 0.4} fill="#FF9800" opacity="0.6" />
          </motion.g>
        );
      })}

      {/* Outer modules */}
      {outerModules.map((m, i) => {
        const cx = 300 + m.dist * Math.cos((m.angle * Math.PI) / 180);
        const cy = 300 + m.dist * Math.sin((m.angle * Math.PI) / 180);
        return (
          <motion.g key={`outer-${i}`}>
            <line x1="300" y1="300" x2={cx} y2={cy} stroke="rgba(255,152,0,0.08)" strokeWidth="0.5" />
            <motion.circle
              cx={cx} cy={cy} r={m.size}
              fill="#1F305E"
              stroke="rgba(255,152,0,0.5)"
              strokeWidth="1"
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 3, delay: m.delay, repeat: Infinity }}
            />
            <circle cx={cx} cy={cy} r={m.size * 0.3} fill="#FF9800" opacity="0.3" />
          </motion.g>
        );
      })}

      {/* Floating data particles */}
      {Array.from({ length: 15 }).map((_, i) => {
        const x = 150 + Math.random() * 300;
        const y = 150 + Math.random() * 300;
        return (
          <motion.circle
            key={`particle-${i}`}
            cx={x} cy={y} r={1.5}
            fill="#FF9800"
            opacity={0}
            animate={{ opacity: [0, 0.6, 0], y: [y, y - 20, y] }}
            transition={{ duration: 3 + Math.random() * 3, delay: i * 0.3, repeat: Infinity }}
          />
        );
      })}
    </svg>
  );
}