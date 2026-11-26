import { Instagram, Linkedin, Mail, MapPin, Code2, Youtube } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CONTACT } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

          {/* Column 1: Brand & Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image
                src="/logo.jpeg"
                alt="YOGA WITH MAHA Logo"
                width={80}
                height={80}
                className="w-16 h-16 rounded-full object-cover border-2 border-primary-foreground/20"
              />
              <span className="font-heading text-xl font-bold tracking-wide">YOGA WITH MAHA</span>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed max-w-xs">
              Movement + Mindset + Life. <br />
              Your sanctuary for peace and healing in North Nazimabad.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/#home" className="hover:text-secondary hover:translate-x-1 transition-all inline-block">Home</Link></li>
              <li><Link href="/#offerings" className="hover:text-secondary hover:translate-x-1 transition-all inline-block">Offerings</Link></li>
              <li><Link href="/#pricing" className="hover:text-secondary hover:translate-x-1 transition-all inline-block">Pricing</Link></li>
              <li><Link href="/#faqs" className="hover:text-secondary hover:translate-x-1 transition-all inline-block">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-secondary hover:translate-x-1 transition-all inline-block">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Visit Us</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 text-secondary" />
                <span>{CONTACT.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 shrink-0 text-secondary" />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white transition">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Socials */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="bg-primary-foreground/10 p-2 rounded-full hover:bg-secondary hover:text-primary transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={CONTACT.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="bg-primary-foreground/10 p-2 rounded-full hover:bg-secondary hover:text-primary transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                // TODO: Confirm Maha's YouTube channel URL
                href={CONTACT.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="bg-primary-foreground/10 p-2 rounded-full hover:bg-secondary hover:text-primary transition-all"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Professional Credit */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-primary-foreground/60 gap-4">
          <p>© 2026 Yoga with Maha. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <Code2 className="w-4 h-4" />
            <span>Designed & Developed by </span>
            <a
              href="https://shanmek.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold hover:text-white transition-colors underline underline-offset-4"
            >
              Shanmek
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
