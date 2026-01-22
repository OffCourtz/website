"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQ" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/95 backdrop-blur-xl shadow-lg py-2" : "bg-transparent py-4"
      }`}
    >
      <nav className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl bg-court-green flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
              <span className="text-white font-bold text-xl font-heading">O</span>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-tennis-yellow rounded-full animate-bounce-slow" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-xl text-charcoal leading-none">OffCourtz</span>
            <span className="text-xs text-muted-foreground">AI Tennis Coach</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative px-4 py-2 text-sm font-medium text-muted-foreground hover:text-court-green transition-colors group"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-tennis-yellow group-hover:w-3/4 transition-all duration-300" />
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button
            className="bg-court-green hover:bg-court-green/90 text-white gap-2 rounded-full px-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            asChild
          >
            <a href="#waitlist">
              <Clock className="w-4 h-4" />
              Join Waitlist
            </a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-xl hover:bg-muted transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-3 text-sm font-medium text-muted-foreground hover:text-court-green hover:bg-court-green/5 rounded-xl transition-all"
              onClick={() => setIsOpen(false)}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {link.label}
            </Link>
          ))}
          <Button className="bg-court-green hover:bg-court-green/90 text-white w-full mt-2 rounded-full" asChild>
            <a href="#waitlist" onClick={() => setIsOpen(false)}>
              Join Waitlist
            </a>
          </Button>
        </div>
      </div>
    </header>
  )
}
