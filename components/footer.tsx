"use client"

import Link from "next/link"
import { Twitter, Instagram, Youtube, Mail, Heart, MapPin } from "lucide-react"

const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
}

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
  { icon: Mail, href: "mailto:hello@offcourtz.com", label: "Email" },
]

export function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-12 sm:pt-20 pb-6 sm:pb-8">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 mb-10 sm:mb-16">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6 group">
              <div className="relative">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-court-green flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all">
                  <span className="text-white font-bold text-lg sm:text-xl font-heading">O</span>
                </div>
                <div className="absolute -top-1 -right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-tennis-yellow rounded-full animate-bounce-slow" />
              </div>
              <div>
                <span className="font-heading font-bold text-lg sm:text-xl">OffCourtz</span>
                <div className="text-[10px] sm:text-xs text-white/50">AI Tennis Coach</div>
              </div>
            </Link>
            <p className="text-white/60 mb-4 sm:mb-6 max-w-sm leading-relaxed text-sm sm:text-base">
              Democratizing world-class tennis coaching with AI. Pro-level instruction at €9.99/month.
            </p>

            <div className="flex items-center gap-2 text-sm text-white/60 mb-4">
              <MapPin className="w-4 h-4 text-clay-orange" />
              <span>Launching in Netherlands</span>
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
