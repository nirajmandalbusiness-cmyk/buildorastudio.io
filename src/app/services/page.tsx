// src/app/services/page.tsx - Services page
import ServicesDetailed from '@/app/components/services/ServicesDetailed'
import PageHeader from '@/app/components/shared/PageHeader'

export default function ServicesPage() {
  return (
    <>
      <PageHeader 
        title="What We Build"
        description="Outcome-focused software engineering, not just development services."
      />
      <ServicesDetailed />
    </>
  )
}