"use client"

import { useEffect, useRef, useState } from "react"
import { Sparkles, Download, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.offcourtz&utm_source=emea_Med"
const APP_STORE_URL = "https://apps.apple.com/gb/app/offcourtz/id6456525563"

export function CtaSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = sectionRef.current?.querySelectorAll(".reveal")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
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
    <section id="download" ref={sectionRef} className="py-16 sm:py-24 md:py-32 bg-charcoal relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-court-green/20 rounded-xl blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-48 sm:w-80 h-48 sm:h-80 bg-tennis-yellow/10 rounded-xl blur-3xl animate-float-delayed" />

        {/* Floating tennis balls */}
        <div className="hidden sm:block absolute top-20 right-[15%] w-6 h-6 bg-tennis-yellow rounded-xl opacity-60 animate-tennis-bounce" />
        <div className="hidden sm:block absolute bottom-32 left-[20%] w-4 h-4 bg-tennis-yellow rounded-xl opacity-40 animate-tennis-bounce delay-300" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center reveal">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-white/10 text-white text-xs sm:text-sm font-medium mb-6 sm:mb-8">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-tennis-yellow" />
            Available Now
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-4 sm:mb-6 text-balance">
            Ready to Become the
            <br />
            <span className="text-tennis-yellow">Player You Know You Can Be?</span>
          </h2>

          <p className="text-base sm:text-xl text-white/70 max-w-2xl mx-auto mb-8 sm:mb-10 px-4 sm:px-0">
            Download OffCourtz now and start improving your tennis technique with AI-powered coaching at just €9.99/month.
          </p>

          {/* Download buttons */}
          <div className="max-w-md mx-auto mb-8 sm:mb-12">
            {isMobile ? (
              <Button
                className="bg-tennis-yellow hover:bg-tennis-yellow/90 text-charcoal h-12 px-6 rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold gap-2"
                onClick={handleMobileDownload}
              >
                <Download className="w-5 h-5" />
                Download App
              </Button>
            ) : (
              <div className="flex flex-col items-center gap-6">
                <div className="flex flex-col items-center gap-3">
                  <Smartphone className="w-8 h-8 text-tennis-yellow" />
                  <p className="text-sm text-white/60 text-center">
                    Scan the QR code with your phone to download
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-6 max-w-md">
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
                      className="w-full bg-white hover:bg-white/90 text-charcoal gap-2 h-12 rounded-xl font-semibold"
                      asChild
                    >
                      <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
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
                      className="w-full bg-court-green hover:bg-court-green/90 text-white gap-2 h-12 rounded-xl font-semibold"
                      asChild
                    >
                      <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                        </svg>
                        Play Store
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-white/50 text-xs sm:text-sm">
            <span>€9.99/month</span>
            <span>3 free analyses to try</span>
            <span>Cancel anytime</span>
            <span className="hidden sm:inline">Secure processing</span>
          </div>
        </div>
      </div>
    </section>
  )
}
