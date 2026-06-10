// src/app/work/page.tsx - Case Studies page
import CaseStudiesGrid from '@/app/work/CaseStudiesGrid'
import PageHeader from '@/app/components/shared/PageHeader'

export default function WorkPage() {
  return (
    <>
      <PageHeader 
        title="Systems We've Built"
        description="Real platforms solving real operational challenges for businesses scaling from $2M to $50M+."
      />
      <CaseStudiesGrid />
    </>
  )
}