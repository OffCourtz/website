"use client"

import { useEffect, useRef } from "react"
import { Check, Sparkles, ArrowRight, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  "Unlimited video analyses",
  "15+ technique parameters per shot",
  "All 900+ exercises with animations",
  "Progress tracking & score history",
  "10+ languages supported",
  "Offline mode—no internet needed",
  "New exercises added monthly",
  "Priority support",
]

export function PricingSection() {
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

  return (
    <section id="pricing" ref={sectionRef} className="py-16 sm:py-24 md:py-32 bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 reveal">
          <span className="inline-block px-3 sm:px-4 py-2 rounded-full bg-court-green/10 text-court-green text-xs sm:text-sm font-medium mb-4">
            Simple Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-charcoal mb-4 sm:mb-6 text-balance">
            Pro Coaching.
            <br />
            <span className="gradient-text">Coffee-Shop Price.</span>
          </h2>
          <p className="text-base sm:text-xl text-muted-foreground px-4 sm:px-0">
            Less than one hour with a traditional coach. Unlimited improvement potential.
          </p>
        </div>

        {/* Single pricing card */}
        <div className="max-w-lg mx-auto reveal">
          <div className="relative bg-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border-2 border-court-green overflow-hidden">
            {/* Popular badge */}
            <div className="absolute -top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="bg-court-green text-white text-xs sm:text-sm font-bold px-4 sm:px-6 py-1.5 sm:py-2 rounded-full shadow-lg flex items-center gap-2">
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />
                Your AI Tennis Coach
              </div>
            </div>

            {/* Launch badge */}
            <div className="flex items-center justify-center gap-2 mt-4 mb-6">
              <Clock className="w-4 h-4 text-clay-orange" />
              <span className="text-sm text-clay-orange font-medium">Launching in 2 weeks</span>
            </div>

            {/* Price */}
            <div className="text-center mb-6 sm:mb-8">
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-5xl sm:text-6xl md:text-7xl font-heading font-bold text-charcoal">€9.99</span>
                <span className="text-muted-foreground text-lg sm:text-xl">/month</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                That's less than €0.33 per day for pro-level coaching
              </p>
            </div>

            {/* Features */}
            <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-court-green flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                  <span className="text-sm sm:text-base text-charcoal">{feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <Button
              className="w-full h-14 sm:h-16 rounded-xl sm:rounded-2xl text-base sm:text-lg font-semibold gap-2 group bg-court-green hover:bg-court-green/90 text-white shadow-lg hover:shadow-xl"
              asChild
            >
              <a href="#waitlist">
                Join Waitlist for Launch Access
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>

            {/* Annual option */}
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-tennis-yellow/10 rounded-xl text-center">
              <p className="text-sm font-medium text-charcoal">
                Annual plan: €99.99/year <span className="text-court-green">(Save 17%)</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">Available at launch</p>
            </div>
          </div>
        </div>

        {/* Trust badges - Better mobile wrapping */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-8 sm:mt-12 reveal">
          {["Cancel anytime", "7-day free trial", "No hidden fees", "Launching in Netherlands first"].map(
            (badge, index) => (
              <div key={index} className="flex items-center gap-1.5 sm:gap-2 text-muted-foreground">
                <Check className="w-3 h-3 sm:w-4 sm:h-4 text-court-green" />
                <span className="text-xs sm:text-sm">{badge}</span>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  )
}
