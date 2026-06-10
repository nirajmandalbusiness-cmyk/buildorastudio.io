// src/components/svgs/BrandSymbol.tsx - Logo mark (Prompt #7)
export default function BrandSymbol({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF9800" />
          <stop offset="100%" stopColor="#FFB74D" />
        </linearGradient>
        <filter id="logoGlow">
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer ring segments */}
      <path d="M24 8 A16 16 0 0 1 40 24" stroke="url(#logoGrad)" strokeWidth="1.5" fill="none" opacity="0.3" />
      <path d="M24 40 A16 16 0 0 1 8 24" stroke="url(#logoGrad)" strokeWidth="1.5" fill="none" opacity="0.3" />
      
      {/* Interconnected nodes */}
      <circle cx="16" cy="24" r="6" stroke="url(#logoGrad)" strokeWidth="1.5" fill="#1F305E" filter="url(#logoGlow)" />
      <circle cx="32" cy="24" r="6" stroke="url(#logoGrad)" strokeWidth="1.5" fill="#1F305E" filter="url(#logoGlow)" />
      
      {/* Connection bridge */}
      <path d="M22 24 L26 24" stroke="url(#logoGrad)" strokeWidth="2" strokeLinecap="round" />
      
      {/* Orbit arcs */}
      <path d="M16 18 C16 10, 32 10, 32 18" stroke="url(#logoGrad)" strokeWidth="1" opacity="0.4" fill="none" />
      <path d="M16 30 C16 38, 32 38, 32 30" stroke="url(#logoGrad)" strokeWidth="1" opacity="0.4" fill="none" />
      
      {/* Center dot */}
      <circle cx="24" cy="24" r="2" fill="url(#logoGrad)" />
      
      {/* Inner glow dots */}
      <circle cx="16" cy="24" r="2" fill="url(#logoGrad)" opacity="0.6" />
      <circle cx="32" cy="24" r="2" fill="url(#logoGrad)" opacity="0.6" />
    </svg>
  );
}