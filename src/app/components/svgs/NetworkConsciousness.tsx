// src/components/svgs/NetworkConsciousness.tsx - Neural network (Prompt #3)
'use client'

import { motion } from 'framer-motion'

export default function NetworkConsciousness() {
  // Generate nodes in a brain-like pattern
  const nodes = [
    // Core cluster
    { id: 1, x: 250, y: 150, size: 6, delay: 0 },
    { id: 2, x: 280, y: 130, size: 5, delay: 0.2 },
    { id: 3, x: 310, y: 140, size: 6, delay: 0.4 },
    { id: 4, x: 260, y: 170, size: 5, delay: 0.6 },
    { id: 5, x: 300, y: 170, size: 7, delay: 0.8 },
    { id: 6, x: 330, y: 160, size: 5, delay: 1.0 },
    
    // Left hemisphere
    { id: 7, x: 200, y: 120, size: 6, delay: 0.3 },
    { id: 8, x: 180, y: 160, size: 5, delay: 0.5 },
    { id: 9, x: 210, y: 190, size: 6, delay: 0.7 },
    { id: 10, x: 170, y: 140, size: 4, delay: 0.9 },
    { id: 11, x: 220, y: 100, size: 5, delay: 1.1 },
    
    // Right hemisphere
    { id: 12, x: 360, y: 120, size: 6, delay: 0.4 },
    { id: 13, x: 380, y: 150, size: 5, delay: 0.6 },
    { id: 14, x: 350, y: 190, size: 6, delay: 0.8 },
    { id: 15, x: 390, y: 170, size: 4, delay: 1.0 },
    { id: 16, x: 340, y: 100, size: 5, delay: 1.2 },
    
    // Outer nodes
    { id: 17, x: 140, y: 100, size: 4, delay: 0.5 },
    { id: 18, x: 420, y: 110, size: 4, delay: 0.7 },
    { id: 19, x: 150, y: 200, size: 4, delay: 0.9 },
    { id: 20, x: 410, y: 200, size: 4, delay: 1.1 },
  ];

  const edges = [
    [1, 2], [1, 4], [1, 5], [2, 3], [2, 7], [3, 5], [3, 6], [3, 12],
    [4, 5], [4, 8], [5, 6], [5, 9], [5, 13], [6, 14], [7, 8], [7, 10],
    [8, 9], [9, 11], [10, 7], [11, 1], [12, 13], [12, 15], [13, 14],
    [14, 16], [15, 13], [16, 3], [17, 7], [18, 12], [19, 9], [20, 14],
    [1, 17], [6, 18], [2, 11], [4, 19], [13, 20], [7, 1]
  ];

  return (
    <svg viewBox="0 0 500 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id="brainGlow" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#FF9800" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#FF9800" stopOpacity="0" />
        </radialGradient>
        <filter id="brainGlowFilter">
          <feGaussianBlur stdDeviation="1" />
        </filter>
      </defs>

      <rect width="500" height="300" fill="#1F305E" />
      
      {/* Subtle glow background */}
      <ellipse cx="280" cy="150" rx="180" ry="100" fill="url(#brainGlow)" />

      {/* Edges (connections) */}
      {edges.map(([from, to], i) => {
        const fromNode = nodes[from - 1];
        const toNode = nodes[to - 1];
        return (
          <motion.line
            key={`edge-${i}`}
            x1={fromNode.x} y1={fromNode.y}
            x2={toNode.x} y2={toNode.y}
            stroke="rgba(255,152,0,0.1)"
            strokeWidth="0.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.1, 0.4, 0.1] }}
            transition={{ duration: 2, delay: i * 0.05, repeat: Infinity }}
          />
        );
      })}

      {/* Nodes */}
      {nodes.map((node) => (
        <motion.g key={node.id}>
          <motion.circle
            cx={node.x} cy={node.y} r={node.size}
            fill="#1F305E" stroke="#FF9800" strokeWidth="1"
            filter="url(#brainGlowFilter)"
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.9, 0.5]
            }}
            transition={{ duration: 2, delay: node.delay, repeat: Infinity }}
          />
          <circle cx={node.x} cy={node.y} r={node.size * 0.3} fill="#FF9800" opacity="0.5" />
        </motion.g>
      ))}
    </svg>
  );
}