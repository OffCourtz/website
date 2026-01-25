"use client"

import Link from "next/link"
import { Instagram, Youtube, Mail, Heart, MapPin } from "lucide-react"

// TikTok icon component
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
)

const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Terms & Conditions", href: "/terms-conditions" },
  ],
}

const socialLinks = [
  //{ icon: TikTokIcon, href: "https://www.tiktok.com/@offcourtz", label: "TikTok" },
  { icon: Instagram, href: "https://www.instagram.com/offcourtz/", label: "Instagram" },
  { icon: Youtube, href: "https://www.youtube.com/@offcourtz", label: "YouTube" },
  { icon: Mail, href: "mailto:contact@offcourtz.com", label: "Email" },
]

export function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-12 sm:pt-20 pb-6 sm:pb-8">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-10 sm:mb-16">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center mb-4 sm:mb-6 group">
              <img 
                src="/images/logo-dark-mode.png"
                alt="OffCourtz Logo"
                className="w-10 h-10 sm:w-12 sm:h-12 object-contain group-hover:scale-110 transition-all"
              />
            </Link>
            <p className="text-white/60 mb-4 sm:mb-6 max-w-sm leading-relaxed text-sm sm:text-base">
              Democratizing world-class tennis coaching with AI. Pro-level instruction at €9.99/month.
            </p>

            <div className="flex items-center gap-2 text-sm text-white/60 mb-4">
              <MapPin className="w-4 h-4 text-clay-orange" />
              <span>Available Worldwide</span>
            </div>

            <div className="flex gap-2 sm:gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-white/5 flex items-center justify-center hover:bg-court-green hover:scale-110 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 sm:mb-5 text-white text-sm sm:text-base">Product</h4>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-tennis-yellow transition-colors inline-flex items-center gap-1 group text-sm sm:text-base"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-tennis-yellow transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold mb-4 sm:mb-5 text-white text-sm sm:text-base">Legal</h4>
            <ul className="space-y-2 sm:space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/60 hover:text-tennis-yellow transition-colors inline-flex items-center gap-1 group text-sm sm:text-base"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-tennis-yellow transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar - unchanged */}
        <div className="border-t border-white/10 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs sm:text-sm text-center sm:text-left">
            © {new Date().getFullYear()} OffCourtz. All rights reserved.
          </p>
          <p className="text-white/40 text-xs sm:text-sm flex items-center gap-1">
            Made with <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-clay-orange fill-clay-orange" /> for tennis lovers
            everywhere
          </p>
        </div>
      </div>
    </footer>
  )
}
