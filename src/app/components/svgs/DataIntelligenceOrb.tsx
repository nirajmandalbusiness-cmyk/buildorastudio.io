// src/components/svgs/DataIntelligenceOrb.tsx - Data flow orb (Prompt #2)
'use client'

import { motion } from 'framer-motion'

export default function DataIntelligenceOrb() {
  const orbitingDots = Array.from({ length: 8 }, (_, i) => ({
    angle: (i * 45 * Math.PI) / 180,
    distance: 60,
    size: 3,
    delay: i * 0.2
  }));

  const floatingParticles = Array.from({ length: 12 }, (_, i) => ({
    x: 100 + Math.random() * 100,
    y: 100 + Math.random() * 100,
    delay: i * 0.3,
    duration: 2 + Math.random() * 2
  }));

  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="orbGlow" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#FF9800" stopOpacity="0.3" />
          <stop offset="60%" stopColor="#FF9800" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#FF9800" stopOpacity="0" />
        </radialGradient>
        <filter id="orbFilter">
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>

      <rect width="200" height="200" fill="transparent" />
      
      {/* Central glow */}
      <circle cx="100" cy="100" r="70" fill="url(#orbGlow)" className="animate-pulse-glow" />

      {/* Orbit ring */}
      <motion.circle
        cx="100" cy="100" r="60"
        stroke="rgba(255,152,0,0.15)"
        strokeWidth="0.5"
        fill="none"
        strokeDasharray="3 4"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: '100px 100px' }}
      />

      {/* Orbiting dots */}
      {orbitingDots.map((dot, i) => {
        const cx = 100 + dot.distance * Math.cos(dot.angle);
        const cy = 100 + dot.distance * Math.sin(dot.angle);
        return (
          <motion.circle
            key={`dot-${i}`}
            cx={cx} cy={cy} r={dot.size}
            fill="#FF9800"
            opacity="0.7"
            filter="url(#orbFilter)"
            animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 2, delay: dot.delay, repeat: Infinity }}
          />
        );
      })}

      {/* Core node */}
      <motion.circle
        cx="100" cy="100" r="12"
        fill="#1F305E" stroke="#FF9800" strokeWidth="1.5"
        filter="url(#orbFilter)"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      <circle cx="100" cy="100" r="5" fill="#FF9800" opacity="0.8" />
      <circle cx="100" cy="100" r="2" fill="#fff" opacity="0.5" />

      {/* Floating particles */}
      {floatingParticles.map((particle, i) => (
        <motion.circle
          key={`particle-${i}`}
          cx={particle.x} cy={particle.y} r="1"
          fill="#FF9800"
          opacity="0"
          animate={{ opacity: [0, 0.5, 0], y: [particle.y, particle.y - 15, particle.y] }}
          transition={{ duration: particle.duration, delay: particle.delay, repeat: Infinity }}
        />
      ))}

      {/* Data flow lines */}
      <motion.path
        d="M40 100 Q70 80, 100 100 T160 100"
        stroke="rgba(255,152,0,0.1)"
        strokeWidth="0.5"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.path
        d="M40 100 Q70 120, 100 100 T160 100"
        stroke="rgba(255,152,0,0.1)"
        strokeWidth="0.5"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 3, delay: 1.5, repeat: Infinity }}
      />
    </svg>
  );
}