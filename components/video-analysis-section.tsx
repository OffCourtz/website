"use client"

import { useEffect, useRef, useState } from "react"
import { Brain, Target, Upload, Play, ChevronRight } from "lucide-react"

const shotTypes = [
  { name: "Serve", icon: "🎾" },
  { name: "Forehand", icon: "💪" },
  { name: "Backhand (1H)", icon: "🎾" },
  { name: "Backhand (2H)", icon: "✌️" },
  { name: "Forehand Volley", icon: "⚡" },
  { name: "Backhand Volley", icon: "🔥" },
  { name: "Overhead Smash", icon: "💥" },
  { name: "Slice", icon: "🌀" },
]

const parameters = [
  { name: "Loose Wrist", score: 85 },
  { name: "Racquet Path", score: 72 },
  { name: "Hip Rotation", score: 91 },
  { name: "Shoulder Turn", score: 78 },
  { name: "Follow Through", score: 88 },
  { name: "Weight Transfer", score: 65 },
  { name: "Contact Point", score: 82 },
  { name: "Knee Bend", score: 74 },
]

export function VideoAnalysisSection() {
  const [activeShot, setActiveShot] = useState(0)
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
    <section ref={sectionRef} className="py-16 sm:py-24 md:py-32 bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-court-green/5 rounded-bl-[200px]" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-tennis-yellow/5 rounded-tr-[200px]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20 reveal">
          <span className="inline-block px-3 sm:px-4 py-2 rounded-full bg-sky-blue/10 text-sky-blue text-xs sm:text-sm font-medium mb-4">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-charcoal mb-4 sm:mb-6 text-balance">
            Record. Analyze.
            <br />
            <span className="gradient-text">Improve.</span>
          </h2>
          <p className="text-base sm:text-xl text-muted-foreground text-pretty px-4 sm:px-0">
            Upload any shot and get instant AI analysis with scores on 20+ parameters. See exactly where to
            improve and track your progress over time.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left: Shot types and flow */}
          <div className="reveal">
            {/* Shot types grid */}
            <div className="mb-8">
              <h3 className="text-lg font-heading font-bold text-charcoal mb-4">Analyze Any Shot</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                {shotTypes.map((shot, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveShot(index)}
                    className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl text-center transition-all duration-300 ${
                      activeShot === index
                        ? "bg-court-green text-white shadow-lg scale-105"
                        : "bg-card border border-border hover:border-court-green hover:shadow-md"
                    }`}
                  >
                    <span className="text-xl sm:text-2xl mb-1 block">{shot.icon}</span>
                    <span className="text-xs sm:text-sm font-medium">{shot.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Process flow */}
            <div className="space-y-4">
              {[
                { icon: Upload, title: "Record or Upload", desc: "Capture your shot from any angle" },
                { icon: Brain, title: "AI Analyzes Frame-by-Frame", desc: "20+ parameters scored instantly" },
                {
                  icon: Target,
                  title: "Get Your Improvement Plan",
                  desc: "Specific drills matched to your weaknesses",
                },
              ].map((step, index) => (
                <div key={index} className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-court-green/10 flex items-center justify-center shrink-0 group-hover:bg-court-green group-hover:scale-110 transition-all">
                    <step.icon className="w-6 h-6 text-court-green group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-charcoal group-hover:text-court-green transition-colors">
                      {step.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">{step.desc}</p>
                  </div>
                  {index < 2 && (
                    <ChevronRight className="w-5 h-5 text-muted-foreground/30 hidden sm:block ml-auto self-center" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Analysis mockup */}
          <div className="reveal">
            <div className="bg-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl border border-border/50">
              {/* Video preview area */}
              <div className="aspect-video bg-gradient-to-br from-charcoal to-charcoal/80 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-3 hover:bg-white/20 transition-colors cursor-pointer group">
                      <Play className="w-8 h-8 sm:w-10 sm:h-10 text-white group-hover:scale-110 transition-transform" />
                    </div>
                    <p className="text-white/60 text-sm">Video Analysis Preview</p>
                    <p className="text-white/40 text-xs">Placeholder for demo video</p>
                  </div>
                </div>
                {/* Shot type badge */}
                <div className="absolute top-3 left-3 bg-court-green text-white text-xs font-medium px-3 py-1 rounded-full">
                  {shotTypes[activeShot].name}
                </div>
                {/* Overall score */}
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur rounded-xl px-3 py-2 text-center">
                  <div className="text-2xl font-bold text-court-green">78</div>
                  <div className="text-[10px] text-muted-foreground">Overall</div>
                </div>
              </div>

              {/* Parameters grid */}
              <h4 className="font-heading font-bold text-charcoal mb-3 text-sm sm:text-base">Technique Parameters</h4>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {parameters.map((param, index) => (
                  <div key={index} className="bg-muted/50 rounded-lg p-2 sm:p-3">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-muted-foreground">{param.name}</span>
                      <span
                        className={`text-xs font-bold ${param.score >= 80 ? "text-court-green" : param.score >= 60 ? "text-clay-orange dark:text-tennis-yellow" : "text-clay-orange"}`}
                      >
                        {param.score}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${param.score >= 80 ? "bg-court-green" : param.score >= 60 ? "bg-clay-orange dark:bg-tennis-yellow" : "bg-clay-orange"}`}
                        style={{ width: `${param.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Improvement tip */}
              <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-tennis-yellow/10 border border-tennis-yellow/20 rounded-xl">
                <div className="flex items-start gap-3">
                  <Target className="w-5 h-5 text-tennis-yellow shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-charcoal">Focus on: Weight Transfer</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Your score of 65% indicates room for improvement. We've matched 5 focus points customized to help you improve.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
