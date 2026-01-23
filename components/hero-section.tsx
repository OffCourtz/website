"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Zap, Star, ArrowDown, Download, Smartphone } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.offcourtz&pcampaignid=web_share"
const APP_STORE_URL = "https://apps.apple.com/gb/app/offcourtz/id6456525563"

export function HeroSection() {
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

    const elements = document.querySelectorAll(".reveal")
    elements.forEach((el) => observer.observe(el))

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
    <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-4 md:left-10 w-48 md:w-72 h-48 md:h-72 bg-tennis-yellow/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-4 md:right-10 w-64 md:w-96 h-64 md:h-96 bg-court-green/10 rounded-full blur-3xl animate-float-delayed" />
        <div className="absolute top-1/2 left-1/3 w-40 md:w-64 h-40 md:h-64 bg-sky-blue/10 rounded-full blur-3xl animate-float" />

        <div className="hidden sm:block absolute top-32 right-[20%] w-8 h-8 bg-tennis-yellow rounded-full shadow-lg animate-tennis-bounce" />
        <div className="absolute top-[60%] left-[10%] sm:left-[15%] w-4 sm:w-6 h-4 sm:h-6 bg-tennis-yellow rounded-full shadow-lg animate-tennis-bounce delay-300" />
        <div className="hidden md:block absolute bottom-32 right-[35%] w-5 h-5 bg-tennis-yellow rounded-full shadow-lg animate-tennis-bounce delay-500" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-center">
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left lg:pr-8 md:ml-4 lg:ml-12">
            <div className="flex flex-wrap items-center gap-2 justify-center lg:justify-start animate-slide-up">
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-court-green/20 border border-court-green/30 text-charcoal text-xs sm:text-sm font-medium">
                <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-court-green" />
                <span>Now Available</span>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-court-green opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-court-green"></span>
                </span>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-charcoal leading-[1.1] animate-slide-up delay-100">
                Pro AI Tennis Coaching.
                <br />
                <span className="relative inline-block">
                  <span className="gradient-text">€9.99/Month.</span>
                  <svg className="absolute -bottom-1 sm:-bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                    <path
                      d="M2 10C50 2 150 2 298 10"
                      stroke="#E5FF00"
                      strokeWidth="4"
                      strokeLinecap="round"
                      className="animate-draw"
                    />
                  </svg>
                </span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-lg mx-auto lg:mx-0 animate-slide-up delay-200 text-pretty">
                Record your serve, forehand, or backhand. Get{" "}
                <span className="text-court-green font-semibold">instant AI analysis</span> with scores on 20+
                parameters. Your affordable personal coach—always in your pocket.
              </p>
            </div>

            {/* Download buttons */}
            <div className="animate-slide-up delay-300">
              {isMobile ? (
                <div className="max-w-md mx-auto lg:mx-0">
                  <Button
                    size="lg"
                    className="bg-court-green hover:bg-court-green/90 text-white h-14 sm:h-16 px-8 sm:px-10 rounded-xl sm:rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold gap-2 w-full sm:w-auto"
                    onClick={handleMobileDownload}
                  >
                    <Download className="w-5 h-5" />
                    Download App
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto lg:mx-0">
                  <Button
                    className="flex-1 bg-charcoal hover:bg-charcoal/90 text-white gap-2 h-14 sm:h-16 rounded-xl sm:rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
                    asChild
                  >
                    <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                      </svg>
                      App Store
                    </a>
                  </Button>
                  <Button
                    className="flex-1 bg-court-green hover:bg-court-green/90 text-white gap-2 h-14 sm:h-16 rounded-xl sm:rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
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
              )}
              <p className="text-sm text-muted-foreground mt-3 text-center lg:text-left">
                7-day free trial. Cancel anytime.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 pt-4 animate-slide-up delay-400 justify-center lg:justify-start">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-court-green to-sky-blue border-2 border-background flex items-center justify-center text-white text-xs font-bold"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-center sm:items-start">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 fill-tennis-yellow text-tennis-yellow" />
                  ))}
                </div>
                <span className="text-xs sm:text-sm text-muted-foreground">Loved by tennis players worldwide</span>
              </div>
            </div>
          </div>

          {/* Phone mockup with video analysis preview */}
          <div className="relative flex justify-center animate-scale-in delay-200 mt-8 lg:mt-0">
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-tennis-yellow/30 to-court-green/30 rounded-[2rem] sm:rounded-[3rem] blur-3xl scale-110 animate-pulse-glow" />

              {/* Phone */}
              <div className="relative w-56 sm:w-72 md:w-80 h-[440px] sm:h-[580px] md:h-[640px] bg-charcoal rounded-[2rem] sm:rounded-[3rem] p-2 sm:p-3 shadow-2xl transform hover:rotate-1 transition-transform duration-500">
                <div className="absolute top-6 sm:top-8 left-1/2 -translate-x-1/2 w-16 sm:w-24 h-4 sm:h-6 bg-charcoal rounded-full z-10" />
                <div className="w-full h-full bg-gradient-to-br from-court-green/20 to-sky-blue/20 rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden relative">
                  <div className="absolute inset-0 flex flex-col">
                    <div className="bg-court-green p-3 text-white text-center text-sm font-medium">
                      Forehand Analysis
                    </div>
                    <div className="flex-1 bg-muted/50 flex items-center justify-center">
                      <div className="text-center p-4">
                        <div className="w-20 h-20 rounded-full bg-court-green/20 flex items-center justify-center mx-auto mb-3">
                          <Zap className="w-10 h-10 text-court-green" />
                        </div>
                        <p className="text-xs text-muted-foreground">Video Preview</p>
                        <p className="text-[10px] text-muted-foreground/60">App screenshot placeholder</p>
                      </div>
                    </div>
                    <div className="bg-background p-3">
                      <div className="text-xs font-medium text-charcoal mb-2">Technique Score</div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full w-[78%] bg-court-green rounded-full" />
                        </div>
                        <span className="text-sm font-bold text-court-green">78/100</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -left-4 sm:-left-16 top-16 sm:top-24 glass rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-xl animate-float max-w-[140px] sm:max-w-[180px]">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-court-green flex items-center justify-center">
                    <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground">Parameters</div>
                    <div className="font-bold text-charcoal text-sm sm:text-base">20+ Scored</div>
                  </div>
                </div>
              </div>

              <div className="absolute -right-2 sm:-right-12 top-32 sm:top-48 glass rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-xl animate-float-delayed max-w-[120px] sm:max-w-[160px]">
                <div className="text-2xl sm:text-3xl font-bold text-court-green">900+</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground">Exercises</div>
              </div>

              <div className="absolute -left-2 sm:-left-8 bottom-20 sm:bottom-32 glass rounded-xl sm:rounded-2xl p-2 sm:p-4 shadow-xl animate-float max-w-[160px] sm:max-w-[200px]">
                <div className="flex items-center gap-2 mb-1 sm:mb-2">
                  <div className="w-2 h-2 rounded-full bg-court-green animate-pulse" />
                  <span className="text-[10px] sm:text-xs font-medium text-court-green">Serve analyzed</span>
                </div>
                <div className="text-xs sm:text-sm text-charcoal font-medium">
                  Toss slightly forward. Hip rotation: 82%
                </div>
              </div>

              <div className="absolute -right-2 sm:-right-4 bottom-16 sm:bottom-24 glass rounded-xl p-2 sm:p-3 shadow-xl animate-float">
                <div className="text-[9px] sm:text-[10px] text-muted-foreground mb-1">Analyze any shot</div>
                <div className="flex flex-wrap gap-1">
                  {["Serve", "Forehand", "Backhand"].map((shot) => (
                    <span
                      key={shot}
                      className="text-[8px] sm:text-[9px] bg-tennis-yellow/20 text-charcoal px-1.5 py-0.5 rounded"
                    >
                      {shot}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 animate-bounce-slow">
          <span className="text-sm text-muted-foreground">Scroll to explore</span>
          <ArrowDown className="w-5 h-5 text-court-green" />
        </div>
      </div>
    </section>
  )
}
