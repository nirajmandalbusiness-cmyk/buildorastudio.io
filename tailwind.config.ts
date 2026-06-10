// tailwind.config.ts - Updated with brand colors
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#FF9800',
          'orange-light': '#FFB74D',
          'orange-dark': '#F57C00',
          navy: '#1F305E',
          'navy-light': '#243665',
          'navy-dark': '#1A2850',
        },
        background: '#1F305E',
        surface: '#243665',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
      },
    },
  },
  plugins: [],
}

export default config