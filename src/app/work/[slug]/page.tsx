// src/app/work/[slug]/page.tsx - Individual case study page
import { notFound } from 'next/navigation'
import CaseStudyDetail from '@/app/work/CaseStudyDetail'

const caseStudies = {
  'retail-inventory-system': {
    title: 'Retail Inventory Intelligence System',
    client: 'National Retail Chain (120+ locations)',
    duration: '16 weeks',
    problem: 'Manual inventory tracking across 120 locations causing 23% annual loss. Stockouts during peak seasons and overstock in off-seasons were costing $2.4M annually.',
    solution: 'Designed and deployed a real-time inventory intelligence platform with predictive reordering algorithms, IoT sensor integration, and automated supplier communication.',
    impact: [
      { metric: '87%', label: 'Reduction in inventory loss' },
      { metric: '94%', label: 'Stockout reduction' },
      { metric: '$1.8M', label: 'Annual cost savings' },
      { metric: '3.2x', label: 'Inventory turnover improvement' }
    ],
    techStack: ['Node.js', 'PostgreSQL', 'React', 'AWS IoT', 'TensorFlow'],
    testimonial: {
      quote: "Buildora didn't just build software—they redesigned how we think about inventory. The system paid for itself in 4 months.",
      author: 'Operations Director',
      company: 'Major Retail Group'
    }
  },
  'hr-management-platform': {
    title: 'Enterprise HR Operations Platform',
    client: 'Technology Company (2,500+ employees)',
    duration: '22 weeks',
    problem: 'Employee onboarding taking 14 days across 7 disconnected tools. HR team spending 60% of time on manual data entry and document processing.',
    solution: 'Built a unified HR operations platform automating the entire employee lifecycle—from recruitment to offboarding—with compliance automation and analytics.',
    impact: [
      { metric: '2 days', label: 'New onboarding time' },
      { metric: '85%', label: 'Reduction in manual HR tasks' },
      { metric: '99.7%', label: 'Compliance accuracy' },
      { metric: '$940K', label: 'Annual operational savings' }
    ],
    techStack: ['Next.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
    testimonial: {
      quote: "The platform transformed our HR department from administrative processors to strategic partners. Buildora understood our workflow better than we did.",
      author: 'VP of People Operations',
      company: 'Enterprise Tech Company'
    }
  },
  'ecommerce-automation': {
    title: 'E-Commerce Operations Dashboard',
    client: 'D2C Brand ($15M+ revenue)',
    duration: '12 weeks',
    problem: 'Order processing delays causing 15% cart abandonment. Warehouse team manually routing 2,000+ daily orders with no real-time visibility.',
    solution: 'Created a centralized operations dashboard with AI-powered order routing, real-time inventory sync across channels, and automated carrier selection.',
    impact: [
      { metric: '94%', label: 'Faster processing time' },
      { metric: '8%', label: 'Cart abandonment reduction' },
      { metric: '3,500+', label: 'Daily orders automated' },
      { metric: '4 months', label: 'Full ROI achieved' }
    ],
    techStack: ['Next.js', 'Node.js', 'MongoDB', 'Redis', 'AWS Lambda'],
    testimonial: {
      quote: "We went from daily operational fires to predictable, scalable operations. The dashboard is now the nerve center of our entire business.",
      author: 'CEO',
      company: 'D2C Commerce Brand'
    }
  }
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = caseStudies[params.slug as keyof typeof caseStudies]
  
  if (!study) {
    notFound()
  }

  return <CaseStudyDetail study={study} />
}

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }))
}