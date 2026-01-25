"use client"

import { useEffect, useRef } from "react"
import { Target, Heart, Users, Globe, Zap, User } from "lucide-react"

export function AboutSection() {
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
    <section id="about" ref={sectionRef} className="py-16 sm:py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          <div className="reveal order-2 lg:order-1">
            <span className="inline-block px-3 sm:px-4 py-2 rounded-full bg-sky-blue/10 text-sky-blue text-xs sm:text-sm font-medium mb-4 sm:mb-6">
              Our Story
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-charcoal mb-4 sm:mb-6 text-balance">
              We're on a Mission to
              <br />
              <span className="gradient-text">Democratize Tennis</span>
            </h2>
            <p className="text-base sm:text-xl text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
              We built OffCourtz because tennis coaching is broken. Great instruction costs €50-100/hour— putting real
              improvement out of reach for most players. We believe everyone deserves a patient, expert coach who speaks
              their language, available whenever they want to practice.
            </p>

            <div className="space-y-4 sm:space-y-6">
              {[
                {
                  icon: User,
                  title: "Person Behind the Screen",
                  description:
                    "I believe great tennis coaching should be available and affordable for every tennis player that wants to learn and improve to become the best version of themselves.",
                  color: "bg-sky-blue",
                },
                {
                  icon: Target,
                  title: "Our Vision",
                  description:
                    "To become the world's leading AI tennis coaching platform—making professional-level instruction accessible to every player, everywhere.",
                  color: "bg-court-green",
                },
                {
                  icon: Heart,
                  title: "Our Philosophy",
                  description:
                    "One cue at a time. Friendly, never judgmental. Expert precision wrapped in beginner-first simplicity.",
                  color: "bg-clay-orange",
                },
                {
                  icon: Zap,
                  title: "Our Promise",
                  description:
                    '"Analyse. Fix. Improve."—immediate, measurable improvement you can see from your very first session.',
                  color: "bg-tennis-yellow",
                  textColor: "text-charcoal",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex gap-3 sm:gap-4 group hover-lift p-3 sm:p-4 rounded-xl sm:rounded-2xl hover:bg-muted/50 transition-all -ml-3 sm:-ml-4"
                >
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl ${item.color} flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all shadow-lg`}
                  >
                    <item.icon className={`w-5 h-5 sm:w-7 sm:h-7 ${item.textColor || "text-white"}`} />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-charcoal mb-1 group-hover:text-court-green transition-colors text-sm sm:text-base">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal relative order-1 lg:order-2">
            {/* Main image container */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-court-green/20 to-sky-blue/20">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 rounded-full bg-court-green/20 flex items-center justify-center mx-auto mb-4">
                      <Users className="w-12 h-12 text-court-green" />
                    </div>
                    <p className="text-muted-foreground text-sm">Team Photo Placeholder</p>
                    <p className="text-muted-foreground/60 text-xs mt-1">Coming after launch</p>
                  </div>
                </div>
              </div>

              {/* Floating stat cards */}
              <div className="absolute -left-2 sm:-left-8 top-1/4 glass rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl animate-float">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-court-green flex items-center justify-center">
                    <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-charcoal">Global</div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground">Availability</div>
                  </div>
                </div>
              </div>

              <div className="absolute -right-2 sm:-right-8 bottom-1/3 glass rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-xl animate-float-delayed">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-clay-orange flex items-center justify-center">
                    <User className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-bold text-charcoal">Raul van den Bedem</div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground">Founder</div>
                  </div>
                </div>
              </div>

              {/* Tagline card */}
              <div className="absolute -bottom-4 sm:-bottom-6 left-4 sm:left-6 right-4 sm:right-6 bg-court-green text-white p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-xl">
                <p className="font-heading font-bold text-lg sm:text-2xl mb-1">"Analyse. Fix. Improve."</p>
                <p className="text-white/80 text-xs sm:text-sm">
                  No fluff, no jargon—just real feedback that makes your next shot better than your last.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
