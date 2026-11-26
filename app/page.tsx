'use client'

import { useEffect } from 'react'
import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import InstructorSection from '@/components/InstructorSection'
import BenefitsSection from '@/components/BenefitsSection'
import PricingSection from '@/components/PricingSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import Footer from '@/components/Footer'
import SanctuaryGallery from '@/components/SanctuaryGallery'
import ContactCallout from '@/components/ContactCallout'
import FaqSection from '@/components/FaqSection'
import OfferingsSection from '@/components/OfferingsSection'

export default function Home() {
  // Smooth-scroll to hash targets when arriving from other pages (e.g. /contact → /#pricing)
  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (!hash) return

    const timer = window.setTimeout(() => {
      const element = document.getElementById(hash)
      if (!element) return
      const headerOffset = 80
      const offsetPosition = element.getBoundingClientRect().top + window.scrollY - headerOffset
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
    }, 100)

    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen text-foreground">
      <Header />

      <HeroSection />

      <InstructorSection />

      <BenefitsSection />

      <OfferingsSection />

      <PricingSection />

      <SanctuaryGallery />

      <TestimonialsSection />

      <FaqSection />

      <ContactCallout />

      <Footer />
    </div>
  )
}
