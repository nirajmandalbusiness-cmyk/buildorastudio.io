// src/app/page.tsx - Complete homepage
import HeroSection from '@/app/components/home/HeroSection'
import TrustIndicators from '@/app/components/home/TrustIndicators'
import ProblemSolution from '@/app/components/home/ProblemSolution'
import FeaturedWork from '@/app/components/home/FeaturedWork'
import ServiceOverview from '@/app/components/home/ServiceOverview'
import ProcessPreview from '@/app/components/home/ProcessPreview'
import CTASection from '@/app/components/home/CTASection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustIndicators />
      <ProblemSolution />
      <FeaturedWork />
      <ServiceOverview />
      <ProcessPreview />
      <CTASection />
    </>
  )
}