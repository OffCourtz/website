"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Zap, Star, ArrowDown, Clock, MapPin, Mail } from "lucide-react"
import { Input } from "@/components/ui/input"

export function HeroSection() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const [timeLeft, setTimeLeft] = useState({
    days: 14,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const launchDate = new Date()
    launchDate.setDate(launchDate.getDate() + 14)

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = launchDate.getTime() - now

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
      setEmail("")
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
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-tennis-yellow/20 border border-tennis-yellow/30 text-charcoal text-xs sm:text-sm font-medium">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-court-green" />
                <span>Launching in 2 Weeks</span>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-court-green opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-court-green"></span>
                </span>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-clay-orange/10 border border-clay-orange/30 text-charcoal text-xs sm:text-sm font-medium">
                <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-clay-orange" />
                <span>Netherlands First</span>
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
                <span className="text-court-green font-semibold">instant AI analysis</span> with scores on 15+ technique
                parameters. Your affordable personal coach—always in your pocket.
              </p>
            </div>

            <div className="animate-slide-up delay-300">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto lg:mx-0">
                  <div className="relative flex-1">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-12 h-14 sm:h-16 rounded-xl sm:rounded-2xl border-2 border-border focus:border-court-green text-base"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-court-green hover:bg-court-green/90 text-white h-14 sm:h-16 px-6 sm:px-8 rounded-xl sm:rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 whitespace-nowrap"
                  >
                    Join Waitlist
                  </Button>
                </form>
              ) : (
                <div className="bg-court-green/10 border border-court-green/30 rounded-2xl p-4 max-w-md mx-auto lg:mx-0">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-court-green flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-charcoal">You're on the list!</p>
                      <p className="text-sm text-muted-foreground">We'll notify you when we launch.</p>
                    </div>
                  </div>
                </div>
              )}
              <p className="text-sm text-muted-foreground mt-3 text-center lg:text-left">
                Be first to know. No spam, just launch updates.
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-sm mx-auto lg:mx-0 animate-slide-up delay-400">
              {[
                { value: timeLeft.days, label: "Days" },
                { value: timeLeft.hours, label: "Hours" },
                { value: timeLeft.minutes, label: "Mins" },
                { value: timeLeft.seconds, label: "Secs" },
              ].map((item, index) => (
                <div key={index} className="bg-charcoal rounded-xl sm:rounded-2xl p-3 sm:p-4 text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-tennis-yellow font-heading">
                    {String(item.value).padStart(2, "0")}
                  </div>
                  <div className="text-xs text-white/60">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 pt-4 animate-slide-up delay-500 justify-center lg:justify-start">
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
                <span className="text-xs sm:text-sm text-muted-foreground">2,847 players already on the waitlist</span>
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
                    <div className="font-bold text-charcoal text-sm sm:text-base">15+ Scored</div>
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
