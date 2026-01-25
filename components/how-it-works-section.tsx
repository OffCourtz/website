"use client"

import { useEffect, useRef, useState } from "react"
import { Camera, Brain, Lightbulb, TrendingUp, Play } from "lucide-react"

const steps = [
  {
    icon: Camera,
    title: "Record Any Shot",
    description:
      "Serve, forehand, backhand (one or two-handed), volleys, overhead smash—you name it. Just prop your phone and swing. No fancy equipment needed.",
    tip: "Works with 7 different shot types",
    color: "bg-tennis-yellow",
    textColor: "text-charcoal",
  },
  {
    icon: Brain,
    title: "AI Scores 20+ Parameters",
    description:
      "Our AI analyzes your video frame-by-frame, scoring 20+ technique parameters. Grip, rotation, follow-through, contact point—everything that matters.",
    tip: "Secure cloud processing. Fast results.",
    color: "bg-court-green",
    textColor: "text-white",
  },
  {
    icon: Lightbulb,
    title: "Get Your Focus Points",
    description:
      "No information overload. We identify the best parts of your technique and give you your TOP 3 recommended points of attention that will make the biggest impact on your game. We help you improve with specific drills from our 900+ exercise library.",
    tip: "Exercises matched to your exact weaknesses",
    color: "bg-sky-blue",
    textColor: "text-white",
  },
  {
    icon: TrendingUp,
    title: "Practice. Re-Record. Improve.",
    description:
      "Do the drills, then record the same shot again. Watch your scores climb. That's the OffCourtz loop—measurable progress you can actually see.",
    tip: "Average player sees improvement in 5 sessions",
    color: "bg-clay-orange",
    textColor: "text-white",
  },
]

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0)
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

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-16 sm:py-24 md:py-32 bg-muted/30 relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-0 w-24 sm:w-32 h-24 sm:h-32 bg-tennis-yellow/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-32 sm:w-48 h-32 sm:h-48 bg-court-green/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20 reveal">
          <span className="inline-block px-3 sm:px-4 py-2 rounded-full bg-tennis-yellow/20 text-charcoal text-xs sm:text-sm font-medium mb-4">
            Simple Process
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-charcoal mb-4 sm:mb-6">
            Four Steps to
            <br />
            <span className="gradient-text">Better Tennis</span>
          </h2>
          <p className="text-base sm:text-xl text-muted-foreground px-4 sm:px-0">
            No expensive gear. No complicated setup. Just you, your phone, and your racquet.
          </p>
        </div>

        {/* Video Section */}
        <div className="max-w-3xl mx-auto mb-12 sm:mb-20 reveal">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-charcoal">
            <video 
              className="w-full aspect-video object-cover"
              controls
              poster="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/app%20screenshot%20placeholder-9LWI57hO3EHX79uPHznVvZYc6Jonms.png"
            >
              <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Serve%20%28Video%29-6LSbbk4J38KxwqwcogaanDtBj76b7z.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <p className="text-center text-sm text-muted-foreground mt-4">Watch how OffCourtz analyzes your tennis technique</p>
        </div>

        {/* Desktop layout */}
        <div className="hidden lg:block reveal">
          <div className="relative">
            {/* Connection line */}
            <div className="absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-tennis-yellow via-court-green via-sky-blue to-clay-orange rounded-full" />

            <div className="grid grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`relative group cursor-pointer transition-all duration-500 ${activeStep === index ? "scale-105" : "opacity-70 hover:opacity-100"}`}
                  onClick={() => setActiveStep(index)}
                >
                  {/* Step number */}
                  <div
                    className={`w-12 h-12 rounded-full ${step.color} ${step.textColor} flex items-center justify-center font-bold text-lg mb-6 mx-auto relative z-10 shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div
                    className={`bg-card rounded-3xl p-6 shadow-lg border-2 transition-all duration-300 ${activeStep === index ? "border-court-green shadow-xl" : "border-transparent"}`}
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl ${step.color} flex items-center justify-center mb-4 group-hover:rotate-6 transition-transform`}
                    >
                      <step.icon className={`w-7 h-7 ${step.textColor}`} />
                    </div>
                    <h3 className="text-lg font-heading font-bold text-charcoal mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{step.description}</p>
                    <div
                      className={`text-xs ${activeStep === index ? "opacity-100" : "opacity-0"} transition-opacity bg-muted rounded-lg p-2`}
                    >
                      {step.tip}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet layout */}
        <div className="lg:hidden space-y-4 sm:space-y-6 reveal">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-3 sm:gap-4 items-start group">
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full ${step.color} ${step.textColor} flex items-center justify-center font-bold text-base sm:text-lg shadow-lg group-hover:scale-110 transition-transform shrink-0`}
                >
                  {String(index + 1).padStart(2, "0")}
                </div>
                {index < steps.length - 1 && (
                  <div className="w-0.5 h-full min-h-[60px] bg-gradient-to-b from-border to-transparent mt-2" />
                )}
              </div>

              <div className="flex-1 bg-card rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-border/50 hover-lift">
                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl ${step.color} flex items-center justify-center mb-3`}
                >
                  <step.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${step.textColor}`} />
                </div>
                <h3 className="text-base sm:text-lg font-heading font-bold text-charcoal mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm mb-3">{step.description}</p>
                <div className="text-xs bg-muted rounded-lg p-2">{step.tip}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
