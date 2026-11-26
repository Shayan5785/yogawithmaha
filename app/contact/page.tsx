import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ContactSection from '@/components/ContactSection'

export const metadata: Metadata = {
  title: 'Contact | Yoga with Maha',
  description:
    'Get in touch with Yoga with Maha in North Nazimabad, Karachi. Book group classes, personal coaching, or corporate wellness via our contact form or Instagram DM.',
}

export default function ContactPage() {
  return (
    <div className="min-h-screen text-foreground">
      <Header />
      <ContactSection />
      <Footer />
    </div>
  )
}
