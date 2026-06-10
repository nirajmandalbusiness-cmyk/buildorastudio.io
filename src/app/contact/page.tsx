// src/app/contact/page.tsx - Contact page
import ContactForm from '@/app/components/contact/ContactForm'
import PageHeader from '@/app/components/shared/PageHeader'

export default function ContactPage() {
  return (
    <>
      <PageHeader 
        title="Start a Conversation"
        description="Tell us about your operational challenges. We'll tell you if we can help."
      />
      <ContactForm />
    </>
  )
}