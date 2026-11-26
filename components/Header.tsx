'use client'

import { useState } from 'react'
import { Instagram, Linkedin, Menu, X, Youtube } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { CONTACT } from '@/lib/contact'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const isHome = pathname === '/'

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (!element) return
    const headerOffset = 80
    const elementPosition = element.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.scrollY - headerOffset
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
  }

  const handleNav = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    type: 'hash' | 'page'
  ) => {
    if (type === 'page') {
      setMobileMenuOpen(false)
      return
    }

    e.preventDefault()
    setMobileMenuOpen(false)

    if (isHome) {
      scrollToSection(href)
    } else {
      router.push(`/#${href}`)
    }
  }

  const navLinks: { name: string; href: string; type: 'hash' | 'page' }[] = [
    { name: 'Home', href: 'home', type: 'hash' },
    { name: 'Offerings', href: 'offerings', type: 'hash' },
    { name: 'Pricing', href: 'pricing', type: 'hash' },
    { name: 'FAQ', href: 'faqs', type: 'hash' },
    { name: 'Contact', href: '/contact', type: 'page' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xs border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-16">

          {/* Logo Section */}
          <Link
            href="/"
            className="shrink-0 flex items-center gap-2 cursor-pointer group"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault()
                scrollToSection('home')
              }
              setMobileMenuOpen(false)
            }}
          >
            <Image
              src="/logo.jpeg"
              alt="YOGA WITH MAHA"
              width={60}
              height={60}
              className="w-12 h-12 rounded-full object-cover border border-primary/20 group-hover:border-primary/60 group-hover:scale-105 transition-all duration-300"
              priority
            />
            <span className="font-heading font-bold text-xl text-primary hidden sm:block group-hover:opacity-80 transition-opacity duration-300 tracking-wide">
              YOGA WITH MAHA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.type === 'page' ? link.href : `/#${link.href}`}
                onClick={(e) => handleNav(e, link.href, link.type)}
                className="relative text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-300 py-1 group"
              >
                {link.name}
                <span className="absolute left-0 bottom-0 w-full h-[2px] bg-primary origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100 rounded-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Socials */}
          <div className="md:flex gap-4 hidden">
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="bg-primary/5 text-foreground/70 p-2 rounded-full hover:bg-primary hover:text-white hover:shadow-md transition-all duration-300 ease-out"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href={CONTACT.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="bg-primary/5 text-foreground/70 p-2 rounded-full hover:bg-primary hover:text-white hover:shadow-md transition-all duration-300 ease-out"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={CONTACT.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="bg-primary/5 text-foreground/70 p-2 rounded-full hover:bg-primary hover:text-white hover:shadow-md transition-all duration-300 ease-out"
            >
              <Youtube className="w-5 h-5" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-foreground hover:bg-primary/10 hover:text-primary rounded-md transition-all duration-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <nav
        className={`absolute top-full left-0 w-full bg-white/95 backdrop-blur-md shadow-lg border-b border-border md:hidden py-4 px-6 space-y-2 z-50 transition-all duration-300 ease-in-out origin-top ${mobileMenuOpen
          ? 'opacity-100 translate-y-0 visible pointer-events-auto'
          : 'opacity-0 -translate-y-4 invisible pointer-events-none'
          }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.type === 'page' ? link.href : `/#${link.href}`}
            onClick={(e) => handleNav(e, link.href, link.type)}
            className="block px-4 py-3 text-base font-medium text-foreground/80 hover:bg-primary/5 hover:text-primary hover:translate-x-2 rounded-lg transition-all duration-300 ease-out"
          >
            {link.name}
          </a>
        ))}

        {/* Mobile Socials */}
        <div className="flex gap-4 pt-4 px-4 border-t border-border/50 mt-2">
          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="bg-primary/5 text-foreground/70 p-2 rounded-full hover:bg-primary hover:text-white transition-all duration-300 ease-out"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <a
            href={CONTACT.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="bg-primary/5 text-foreground/70 p-2 rounded-full hover:bg-primary hover:text-white transition-all duration-300 ease-out"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={CONTACT.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="bg-primary/5 text-foreground/70 p-2 rounded-full hover:bg-primary hover:text-white transition-all duration-300 ease-out"
          >
            <Youtube className="w-5 h-5" />
          </a>
        </div>
      </nav>
    </header>
  )
}
