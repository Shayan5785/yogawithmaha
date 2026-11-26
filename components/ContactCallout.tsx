import Link from 'next/link'
import { Instagram, Mail, ArrowRight } from 'lucide-react'
import { CONTACT } from '@/lib/contact'

export default function ContactCallout() {
  return (
    <section id="contact" className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/80 via-background to-primary/5 pointer-events-none" />
          <div className="relative z-10 px-8 py-12 sm:px-12 sm:py-16 text-center max-w-2xl mx-auto">
            <p className="text-primary text-xs font-bold uppercase tracking-widest font-sans mb-3">
              Let&apos;s Connect
            </p>
            <h2 className="text-primary text-3xl md:text-4xl font-heading font-bold mb-4 text-foreground">
              Ready to Begin?
            </h2>
            <p className="text-muted text-lg font-sans leading-relaxed mb-8">
              Book your spot via Instagram DM, or visit our contact page to send a detailed inquiry — we&apos;ll guide you to the right class.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-3.5 font-semibold shadow-md transition"
              >
                <Instagram className="w-4 h-4" />
                Book via Instagram DM
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary/10 rounded-full px-8 py-3.5 font-semibold transition"
              >
                <Mail className="w-4 h-4" />
                Go to Contact Page
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
