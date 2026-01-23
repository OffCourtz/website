"use client"

import { useEffect, useRef } from "react"
import { Smartphone, Video, Target, Globe, Brain, Sparkles } from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "20+ Parameters. Every Shot.",
    description:
      "Our AI doesn't just watch—it measures. Grip angle, hip rotation, follow-through, contact point... 20+ technique parameters scored on every video you upload. Know exactly what to fix.",
    color: "bg-court-green",
    accent: "text-court-green",
  },
  {
    icon: Smartphone,
    title: "Fast AI. Secure Processing.",
    description:
      "Upload your video and get instant AI analysis. Your data is processed securely and we never share your videos with third parties. Privacy-first approach.",
    color: "bg-sky-blue",
    accent: "text-sky-blue",
  },
  {
    icon: Video,
    title: "900+ Exercises. Zero Confusion.",
    description:
      "Pro-level drills broken down into animated step-by-step guides even a total beginner can follow. Matched automatically to your weaknesses. No more YouTube guessing.",
    color: "bg-tennis-yellow",
    textColor: "text-charcoal",
    accent: "text-amber-600",
  },
  {
    icon: Target,
    title: "One Cue at a Time.",
    description:
      "Information overload kills progress. We give you ONE thing to focus on—the single adjustment that'll have the biggest impact. Master it, then move on.",
    color: "bg-clay-orange",
    accent: "text-clay-orange",
  },
  {
    icon: Globe,
    title: "Available Worldwide.",
    description:
      "Download OffCourtz from the App Store or Google Play. Whether you're in Europe, the US, or anywhere else—get pro-level tennis coaching right on your phone.",
    color: "bg-court-green",
    accent: "text-court-green",
  },
  {
    icon: Sparkles,
    title: "Track Your Progress.",
    description:
      "Watch your scores climb over time. Re-record the same shot after practice and see exactly how much you've improved. Data that actually motivates.",
    color: "bg-sky-blue",
    accent: "text-sky-blue",
  },
]

export function FeaturesSection() {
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
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    )

    const elements = sectionRef.current?.querySelectorAll(".reveal")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" ref={sectionRef} className="py-16 sm:py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 sm:w-1/3 h-1/4 sm:h-1/3 bg-tennis-yellow/5 rounded-bl-[100px] sm:rounded-bl-[200px]" />
      <div className="absolute bottom-0 left-0 w-1/3 sm:w-1/4 h-1/5 sm:h-1/4 bg-court-green/5 rounded-tr-[100px] sm:rounded-tr-[200px]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20 reveal">
          <span className="inline-block px-3 sm:px-4 py-2 rounded-full bg-court-green/10 text-court-green text-xs sm:text-sm font-medium mb-4">
            Why OffCourtz?
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-charcoal mb-4 sm:mb-6 text-balance">
            Everything You Need.
            <br />
            <span className="gradient-text">Nothing You Don't.</span>
          </h2>
          <p className="text-base sm:text-xl text-muted-foreground text-pretty px-4 sm:px-0">
            Other apps drown you in stats that mean nothing. We focus on what actually matters: fixing your technique
            and making you better, one swing at a time.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="reveal group relative bg-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg hover-lift border border-border/50"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Hover gradient */}
              <div
                className={`absolute inset-0 rounded-2xl sm:rounded-3xl ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
              />

              <div
                className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl ${feature.color} flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}
              >
                <feature.icon className={`w-6 h-6 sm:w-8 sm:h-8 ${feature.textColor || "text-white"}`} />
              </div>

              <h3 className="text-lg sm:text-xl font-heading font-bold text-charcoal mb-2 sm:mb-3 group-hover:text-court-green transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{feature.description}</p>

              {/* Corner accent */}
              <div
                className={`absolute top-4 right-4 w-2 h-2 rounded-full ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity`}
              />
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-20 reveal">
          <div className="bg-charcoal rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
              {[
                { value: "€9.99", label: "Per Month" },
                { value: "20+", label: "Parameters Analyzed" },
                { value: "900+", label: "Exercises" },
                { value: "7", label: "Shot Types" },
              ].map((stat, index) => (
                <div key={index} className="group">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-tennis-yellow mb-1 sm:mb-2 group-hover:scale-110 transition-transform">
                    {stat.value}
                  </div>
                  <div className="text-white/70 text-xs sm:text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
