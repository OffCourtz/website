"use client"

import { useEffect, useRef, useState } from "react"
import { Dumbbell, Play, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const categories = [
  { name: "All", count: 900 },
  { name: "Serve", count: 120 },
  { name: "Forehand", count: 145 },
  { name: "Backhand", count: 130 },
  { name: "Volley", count: 95 },
  { name: "Footwork", count: 180 },
  { name: "Fitness", count: 230 },
]

const exercises = [
  { name: "Trophy Position Drill", category: "Serve", level: "Beginner", duration: "5 min" },
  { name: "Topspin Forehand Loop", category: "Forehand", level: "Intermediate", duration: "8 min" },
  { name: "Two-Hand Backhand Drive", category: "Backhand", level: "Beginner", duration: "6 min" },
  { name: "Split Step Timing", category: "Footwork", level: "All Levels", duration: "4 min" },
  { name: "Net Approach Volley", category: "Volley", level: "Intermediate", duration: "7 min" },
  { name: "Slice Backhand Control", category: "Backhand", level: "Advanced", duration: "10 min" },
]

const scrollToWaitlist = () => {
  const waitlistSection = document.getElementById("waitlist")
  if (waitlistSection) {
    waitlistSection.scrollIntoView({ behavior: "smooth" })
  }
}

export function ExerciseLibrarySection() {
  const [activeCategory, setActiveCategory] = useState(0)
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

  const scrollToDownload = () => {
    const downloadSection = document.getElementById("download")
    if (downloadSection) {
      downloadSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleCategoryClick = (index: number) => {
    setActiveCategory(index)
    scrollToDownload()
  }

  return (
    <section ref={sectionRef} className="py-16 sm:py-24 md:py-32 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="reveal">
            <span className="inline-block px-3 sm:px-4 py-2 rounded-full bg-tennis-yellow/20 text-charcoal text-xs sm:text-sm font-medium mb-4 sm:mb-6">
              Massive Library
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-charcoal mb-4 sm:mb-6 text-balance">
              900+ Exercises.
              <br />
              <span className="gradient-text">Zero Confusion.</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
              From grip basics to advanced topspin, we've got 900+ ways to level up. Each exercise comes with animated
              demonstrations even a complete beginner can follow. No more YouTube rabbit holes.
            </p>

            <div className="space-y-4 mb-8">
              {[
                "Animated step-by-step instructions",
                "Matched to your specific weaknesses",
                "Difficulty levels from beginner to pro",
                "New exercises added monthly",
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-court-green flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm sm:text-base text-charcoal">{feature}</span>
                </div>
              ))}
            </div>

            {/* Category pills */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat, index) => (
                <button
                  key={index}
                  onClick={() => handleCategoryClick(index)}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                    activeCategory === index
                      ? "bg-court-green text-white shadow-lg"
                      : "bg-card border border-border hover:border-court-green"
                  }`}
                >
                  {cat.name} <span className="opacity-60">({cat.count})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Exercise cards */}
          <div className="reveal">
            <div className="space-y-3 sm:space-y-4">
              {exercises.map((exercise, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-lg border border-border/50 hover-lift group cursor-pointer"
                  style={{ animationDelay: `${index * 100}ms` }}
                  onClick={scrollToDownload}
                >
                  <div className="flex items-center gap-4">
                    {/* Thumbnail placeholder */}
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-gradient-to-br from-court-green/20 to-sky-blue/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <Play className="w-6 h-6 sm:w-8 sm:h-8 text-court-green" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-heading font-bold text-charcoal text-sm sm:text-base group-hover:text-court-green transition-colors truncate">
                        {exercise.name}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2 mt-1">
                        <span className="text-xs bg-court-green/10 text-court-green px-2 py-0.5 rounded-full">
                          {exercise.category}
                        </span>
                        <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                          {exercise.level}
                        </span>
                        <span className="text-xs text-muted-foreground">{exercise.duration}</span>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-court-green group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 text-center">
              <Button
                variant="outline"
                className="rounded-full gap-2 border-court-green text-court-green hover:bg-court-green hover:text-white bg-transparent"
                onClick={scrollToDownload}
              >
                <Dumbbell className="w-4 h-4" />
                Explore All 900+ Exercises
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
