// src/app/process/page.tsx - Process page
import ProcessDetailed from '@/app/components/process/ProcessDetailed'
import PageHeader from '@/app/components/shared/PageHeader'

export default function ProcessPage() {
  return (
    <>
      <PageHeader 
        title="How We Engineer Systems"
        description="A proven methodology refined across 40+ enterprise system deployments."
      />
      <ProcessDetailed />
    </>
  )
}