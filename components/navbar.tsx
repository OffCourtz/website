"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Download, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.offcourtz&utm_source=emea_Med"
const APP_STORE_URL = "https://apps.apple.com/gb/app/offcourtz/id6456525563"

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
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const checkMobile = () => {
      const userAgent = navigator.userAgent || navigator.vendor
      const isIOS = /iPad|iPhone|iPod/.test(userAgent)
      const isAndroid = /android/i.test(userAgent)
      setIsMobile(isIOS || isAndroid)
    }
    checkMobile()
  }, [])

  const handleMobileDownload = () => {
    const userAgent = navigator.userAgent || navigator.vendor
    const isIOS = /iPad|iPhone|iPod/.test(userAgent)
    if (isIOS) {
      window.location.href = APP_STORE_URL
    } else {
      window.location.href = PLAY_STORE_URL
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/95 backdrop-blur-xl shadow-lg py-2" : "bg-transparent py-4"
      }`}
    >
      <nav className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center group">
          <img 
            src="/images/logo-light-mode.png"
            alt="OffCourtz Logo"
            className="w-10 h-10 sm:w-12 sm:h-12 object-contain transform group-hover:scale-110 transition-all duration-300"
          />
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

        <div className="hidden md:flex items-center gap-2">
          {isMobile ? (
            <Button
              size="sm"
              className="bg-court-green hover:bg-court-green/90 text-white gap-2 rounded-xl px-4 py-2 h-9 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              onClick={handleMobileDownload}
            >
              <Download className="w-4 h-4" />
              Download App
            </Button>
          ) : (
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  size="sm"
                  className="bg-court-green hover:bg-court-green/90 text-white gap-2 rounded-xl px-4 py-2 h-9 shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  <Download className="w-4 h-4" />
                  Download App
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-center text-2xl font-heading">Download OffCourtz</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col items-center gap-6 py-6">
                  <div className="flex flex-col items-center gap-3">
                    <Smartphone className="w-8 h-8 text-court-green" />
                    <p className="text-sm text-muted-foreground text-center">
                      Scan the QR code with your phone to download
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-4 w-full">
                    {/* App Store QR */}
                    <div className="flex flex-col items-center gap-3">
                      <div className="bg-white p-3 rounded-xl shadow-lg">
                        <img
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(APP_STORE_URL)}`}
                          alt="App Store QR Code"
                          width={120}
                          height={120}
                          className="rounded-lg"
                        />
                      </div>
                      <Button
                        className="w-full bg-charcoal hover:bg-charcoal/90 text-white gap-2 rounded-xl h-10 text-sm"
                        asChild
                      >
                        <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                          </svg>
                          App Store
                        </a>
                      </Button>
                    </div>
                    {/* Play Store QR */}
                    <div className="flex flex-col items-center gap-3">
                      <div className="bg-white p-3 rounded-xl shadow-lg">
                        <img
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(PLAY_STORE_URL)}`}
                          alt="Play Store QR Code"
                          width={120}
                          height={120}
                          className="rounded-lg"
                        />
                      </div>
                      <Button
                        className="w-full bg-court-green hover:bg-court-green/90 text-white gap-2 rounded-xl h-10 text-sm"
                        asChild
                      >
                        <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                          </svg>
                          Play Store
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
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
          <Button 
            className="bg-court-green hover:bg-court-green/90 text-white rounded-xl gap-2 mt-2 h-12" 
            onClick={() => {
              setIsOpen(false)
              handleMobileDownload()
            }}
          >
            <Download className="w-4 h-4" />
            Download App
          </Button>
        </div>
      </div>
    </header>
  )
}
