"use client"

import { useEffect, useRef } from "react"
import { Trophy, Flame, Target, Swords } from "lucide-react"

const features = [
  {
    icon: Swords,
    title: "Challenge Friends",
    description: "Compete head-to-head and settle debates about who's improving faster. Bragging rights included.",
    color: "bg-court-green",
  },
  {
    icon: Trophy,
    title: "Climb Leaderboards",
    description: "See how you stack up against players at your level. Nothing like a little healthy competition.",
    color: "bg-tennis-yellow",
    textColor: "text-charcoal",
  },
  {
    icon: Target,
    title: "Daily Challenges",
    description: "Quick, fun drills to keep you practicing. Complete them all and unlock special badges.",
    color: "bg-clay-orange",
  },
  {
    icon: Flame,
    title: "Build Streaks",
    description: "Practice daily, build your streak, earn rewards. Watch that streak count grow into a habit.",
    color: "bg-sky-blue",
  },
]

export function CommunitySection() {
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
    <section ref={sectionRef} className="py-16 sm:py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-muted/30 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 reveal">
          <span className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-court-green/10 text-court-green text-xs sm:text-sm font-medium mb-3 sm:mb-4">
            Better Together
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-charcoal mb-4 sm:mb-6 text-balance">
            Tennis Is More Fun
            <span className="block sm:inline"> </span>
            <span className="gradient-text">With Friends</span>
          </h2>
          <p className="text-sm sm:text-lg md:text-xl text-muted-foreground px-2 sm:px-0 leading-relaxed">
            Stay motivated with challenges, streaks, and a community of players all getting better together.
          </p>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 reveal">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-lg border border-border/50 hover-lift text-center"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl ${feature.color} flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg`}
              >
                <feature.icon className={`w-7 h-7 sm:w-8 sm:h-8 ${feature.textColor || "text-white"}`} />
              </div>
              <h3 className="text-base sm:text-xl font-heading font-bold text-charcoal mb-2 sm:mb-3 group-hover:text-court-green transition-colors">
                {feature.title}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-16 reveal">
          <div className="bg-gradient-to-r from-court-green to-sky-blue rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 text-center text-white shadow-xl">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white/20 rounded-full text-xs sm:text-sm font-medium mb-3 sm:mb-4">
              <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Coming Soon
            </div>
            <h3 className="text-lg sm:text-2xl md:text-3xl font-heading font-bold mb-2 sm:mb-4">Live Training Mode</h3>
            <p className="text-white/80 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Real-time AI feedback as you play. No more recording and reviewing—get instant cues mid-rally. Download the
              app to stay updated.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
