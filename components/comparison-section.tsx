"use client"

import { useEffect, useRef } from "react"
import { Check, X, TrendingUp, Clock, Wallet, Users } from "lucide-react"

export function ComparisonSection() {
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

  const comparisons = [
    {
      feature: "Cost per month",
      traditional: "€200-400",
      offcourtz: "€9.99",
      winner: "offcourtz",
    },
    {
      feature: "Availability",
      traditional: "1-2 hours/week",
      offcourtz: "24/7 unlimited",
      winner: "offcourtz",
    },
    {
      feature: "Video analysis",
      traditional: "Sometimes",
      offcourtz: "Every shot, 20+ parameters",
      winner: "offcourtz",
    },
    {
      feature: "Progress tracking",
      traditional: "Manual notes",
      offcourtz: "Automatic with scores",
      winner: "offcourtz",
    },
    {
      feature: "Exercise library",
      traditional: "Coach's memory",
      offcourtz: "900+ with animations",
      winner: "offcourtz",
    },
    {
      feature: "Consistency",
      traditional: "Varies by session",
      offcourtz: "Same high quality every time",
      winner: "offcourtz",
    },
  ]

  return (
    <section ref={sectionRef} className="py-16 sm:py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 reveal">
          <span className="inline-block px-3 sm:px-4 py-2 rounded-full bg-clay-orange/10 text-clay-orange text-xs sm:text-sm font-medium mb-4">
            The Smart Choice
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-charcoal mb-4 sm:mb-6 text-balance">
            A Year of OffCourtz Costs Less
            <br />
            <span className="gradient-text">Than One Coaching Session</span>
          </h2>
          <p className="text-base sm:text-xl text-muted-foreground text-pretty px-4 sm:px-0">
            Traditional coaching is great—if you can afford €50-100/hour. For the rest of us, there's OffCourtz.
          </p>
        </div>

        {/* Comparison cards */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto mb-12 sm:mb-16 reveal">
          {/* Traditional Coach */}
          <div className="bg-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 border-2 border-border shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                <Users className="w-6 h-6 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-charcoal">Traditional Coach</h3>
                <p className="text-sm text-muted-foreground">€50-100 per hour</p>
              </div>
            </div>
            <ul className="space-y-3">
              {[
                "Limited to scheduled sessions",
                "No video analysis between lessons",
                "Expensive for regular practice",
                "Feedback varies by coach",
                "No progress metrics",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-clay-orange/10 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3 h-3 text-clay-orange" />
                  </div>
                  <span className="text-sm text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-border">
              <div className="text-sm text-muted-foreground">Annual cost (1 lesson/week)</div>
              <div className="text-3xl font-bold text-charcoal">€2,600 - €5,200</div>
            </div>
          </div>

          {/* OffCourtz */}
          <div className="bg-court-green rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-tennis-yellow text-charcoal text-xs font-bold px-3 py-1 rounded-full">
              SAVE 95%+
            </div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold">OffCourtz</h3>
                <p className="text-sm text-white/70">€9.99 per month</p>
              </div>
            </div>
            <ul className="space-y-3">
              {[
                "Available 24/7, unlimited practice",
                "AI analysis on every single shot",
                "900+ exercises with animations",
                "Consistent expert-level feedback",
                "Automatic progress tracking",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-tennis-yellow flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-charcoal" />
                  </div>
                  <span className="text-sm text-white/90">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-white/20">
              <div className="text-sm text-white/70">Annual cost (unlimited)</div>
              <div className="text-3xl font-bold text-tennis-yellow">€119.88</div>
            </div>
          </div>
        </div>

        {/* Key stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 reveal">
          {[
            { icon: Wallet, value: "€9.99", label: "Per month", sublabel: "Cancel anytime" },
            { icon: Clock, value: "24/7", label: "Availability", sublabel: "Always ready" },
            { icon: TrendingUp, value: "20+", label: "Parameters", sublabel: "Per analysis" },
            { icon: Users, value: "900+", label: "Exercises", sublabel: "With animations" },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-card rounded-xl sm:rounded-2xl p-4 sm:p-6 text-center shadow-lg border border-border/50 hover-lift"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-court-green/10 flex items-center justify-center mx-auto mb-3">
                <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-court-green" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-charcoal font-heading">{stat.value}</div>
              <div className="text-sm text-charcoal font-medium">{stat.label}</div>
              <div className="text-xs text-muted-foreground">{stat.sublabel}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
