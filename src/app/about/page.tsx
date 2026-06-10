// src/app/about/page.tsx - About page
import AboutContent from '@/app/components/about/AboutContent'
import PageHeader from '@/app/components/shared/PageHeader'

export default function AboutPage() {
  return (
    <>
      <PageHeader 
        title="Engineering Partner, Not Vendor"
        description="We operate as an extension of your leadership team, focused on long-term system architecture."
      />
      <AboutContent />
    </>
  )
}