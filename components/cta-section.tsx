"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sparkles, Mail, CheckCircle, Clock } from "lucide-react"

export function CtaSection() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
      setEmail("")
    }
  }

  return (
    <section id="waitlist" ref={sectionRef} className="py-16 sm:py-24 md:py-32 bg-charcoal relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 sm:w-96 h-64 sm:h-96 bg-court-green/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-48 sm:w-80 h-48 sm:h-80 bg-tennis-yellow/10 rounded-full blur-3xl animate-float-delayed" />

        {/* Floating tennis balls */}
        <div className="hidden sm:block absolute top-20 right-[15%] w-6 h-6 bg-tennis-yellow rounded-full opacity-60 animate-tennis-bounce" />
        <div className="hidden sm:block absolute bottom-32 left-[20%] w-4 h-4 bg-tennis-yellow rounded-full opacity-40 animate-tennis-bounce delay-300" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center reveal">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/10 text-white text-xs sm:text-sm font-medium mb-6 sm:mb-8">
            <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-tennis-yellow" />
            Launching in 2 weeks
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-4 sm:mb-6 text-balance">
            Ready to Become the
            <br />
            <span className="text-tennis-yellow">Player You Know You Can Be?</span>
          </h2>

          <p className="text-base sm:text-xl text-white/70 max-w-2xl mx-auto mb-8 sm:mb-10 px-4 sm:px-0">
            Join 2,847 players on the waitlist. Be first to get AI tennis coaching at €9.99/month when we launch in the
            Netherlands.
          </p>

          {/* Waitlist form */}
          <div className="max-w-md mx-auto mb-8 sm:mb-12">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-12 h-14 sm:h-16 rounded-xl sm:rounded-2xl bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-tennis-yellow"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="bg-tennis-yellow hover:bg-tennis-yellow/90 text-charcoal h-14 sm:h-16 px-6 sm:px-8 rounded-xl sm:rounded-2xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Join Waitlist
                </Button>
              </form>
            ) : (
              <div className="bg-court-green/20 border border-court-green/30 rounded-2xl p-4 sm:p-6 flex items-center gap-4 justify-center">
                <CheckCircle className="w-8 h-8 text-court-green" />
                <div className="text-left">
                  <p className="font-semibold text-white text-lg">You're on the list!</p>
                  <p className="text-sm text-white/70">We'll email you the moment we launch.</p>
                </div>
              </div>
            )}
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-white/50 text-xs sm:text-sm">
            <span>Netherlands launch first</span>
            <span>€9.99/month</span>
            <span>7-day free trial</span>
            <span className="hidden sm:inline">Cancel anytime</span>
          </div>

          {/* App store badges placeholder */}
          <div className="mt-8 sm:mt-12 pt-8 sm:pt-12 border-t border-white/10">
            <p className="text-white/40 text-sm mb-4">Coming soon to</p>
            <div className="flex items-center justify-center gap-4">
              <div className="bg-white/5 rounded-xl px-6 py-3 border border-white/10">
                <span className="text-white/70 text-sm">App Store</span>
              </div>
              <div className="bg-white/5 rounded-xl px-6 py-3 border border-white/10">
                <span className="text-white/70 text-sm">Google Play</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
