"use client"

import { useEffect, useRef, useState } from "react"
import { Star, Quote, ChevronLeft, ChevronRight, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    name: "Alex Korzhikov",
    role: "Beginner",
    location: "Amsterdam, NL",
    timeline: "3 weeks using app",
    content:
      "I've been playing tennis for about two years, and the Offcourtz app helped me a lot improving my game. It breaks down shot technique, explains the physics of the game, and match tactics. I record my shots during the training, check in-app analytics, follow the exercises, and consistently feel my game improving.",
    rating: 5,
    avatar: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Alex-mhdgYs09JVDQo8avLldkE5ys8RRXME.jpeg",
    highlight: "From zero to consistent rallies",
  },
  //{
  //  name: "Sarah Mitchell",
  //  role: "Returning Player",
  //  location: "London, UK",
  //  timeline: "4 weeks using app",
  //  content:
  //    "Picked up tennis again after 10 years. The 20+ parameters thing sounded like marketing until I saw my serve analysis—it caught things I never noticed. The matched exercises actually fixed my issues.",
  //  rating: 5,
  //  avatar: "/dutch-woman-tennis-player-smiling.jpg",
  //  highlight: "Fixed 10 years of bad habits",
  //},
  {
    name: "Igor",
    role: "Club Player",
    location: "Amsterdam, NL",
    timeline: "6 weeks using app",
    content:
      "After years of playing tennis, my progress had almost vanished and my skills plateaued. The Offcourtz app helped me discover "focus points" — concrete aspects of my technique that were holding me back. Now I feel empowered and back on a clear development track.",
    rating: 5,
    //avatar: "/middle-aged-man-tennis-player-portrait.jpg",
    highlight: "Backhand score: 62 → 84",
  },
  {
    name: "Danny",
    role: "Expert",
    location: "Netherlands",
    timeline: "Tennis coaching anywhere anytime",
    content:
      "With Offcourtz I always have the possibility to practice and improve my game anywhere I go. Its hard for me to plan physical tennis lessons with a tennis coach, but with the app I can analyse my swings, improve my technique and plan my training whenever I have time",
    rating: 5,
    avatar: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Danny-5T0a56mP8osypPJ4bivgTo2THrtgeo.jpeg",
    highlight: "Tennis coaching anywhere anytime",
  },
  //{
  //  name: "Emma Schmidt",
  //  role: "Tennis Mom",
  //  location: "Berlin, Germany",
  //  timeline: "5 weeks using app",
  //  content:
  //    "Between work and kids, I get maybe 30 minutes to practice. €9.99 for unlimited AI coaching? No brainer. The app is so easy to use. Finally improving without expensive lessons!",
  //  rating: 5,
  //  avatar: "/woman-tennis-player-smiling-portrait.jpg",
  //  highlight: "Pro coaching on a mom's schedule",
  //},
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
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

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 md:py-24 lg:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="hidden xs:block absolute top-0 left-1/2 -translate-x-1/2 w-[300px] sm:w-[500px] md:w-[800px] h-[300px] sm:h-[500px] md:h-[800px] bg-tennis-yellow/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-16 reveal">
          <span className="inline-block px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-clay-orange/10 text-clay-orange text-xs sm:text-sm font-medium mb-3 sm:mb-4">
            User Stories
          </span>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-charcoal mb-3 sm:mb-4 md:mb-6 text-balance">
            Early Players Are
            <br className="hidden xs:block" />
            <span className="xs:hidden"> </span>
            <span className="gradient-text">Already Improving</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground px-2 sm:px-4 md:px-0">
            Real feedback from our beta testers. These are actual results.
          </p>
        </div>

        {/* Main testimonial card */}
        <div className="max-w-4xl mx-auto reveal">
          <div className="relative bg-card rounded-xl sm:rounded-2xl md:rounded-[2rem] p-4 xs:p-5 sm:p-8 md:p-12 shadow-xl sm:shadow-2xl border border-border/50">
            {/* Quote icon */}
            <Quote className="absolute top-3 sm:top-6 md:top-8 right-3 sm:right-6 md:right-8 w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 text-tennis-yellow/20" />

            {/* Beta badge */}
            <div className="absolute top-3 sm:top-6 md:top-8 left-3 sm:left-6 md:left-8 bg-court-green/10 text-court-green text-[10px] sm:text-xs font-medium px-2 sm:px-3 py-0.5 sm:py-1 rounded-full flex items-center gap-1">
              <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4" />
              Verified User
            </div>

            {/* Content */}
            <div className="flex flex-col items-center mt-10 xs:mt-8 sm:mt-4 md:mt-0 md:flex-row gap-4 sm:gap-6 md:gap-8 md:items-start">
              <div className="flex flex-col items-center shrink-0">
                <div className="relative">
                  <img
                    src={testimonials[activeIndex].avatar || "/placeholder.svg"}
                    alt={testimonials[activeIndex].name}
                    className="w-14 h-14 xs:w-16 xs:h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-lg sm:rounded-xl md:rounded-2xl object-cover shadow-md sm:shadow-lg"
                  />
                  <div className="absolute -bottom-1.5 -right-1.5 sm:-bottom-2 sm:-right-2 w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-court-green rounded-md sm:rounded-lg flex items-center justify-center">
                    <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 fill-white text-white" />
                  </div>
                </div>
                <div className="mt-2 sm:mt-3 md:mt-4 text-center">
                  <div className="font-heading font-bold text-charcoal text-xs sm:text-sm md:text-base">
                    {testimonials[activeIndex].name}
                  </div>
                  <div className="text-[10px] sm:text-xs md:text-sm text-muted-foreground">
                    {testimonials[activeIndex].role}
                  </div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground">
                    {testimonials[activeIndex].location}
                  </div>
                  <div className="mt-1.5 sm:mt-2 px-2 py-0.5 sm:px-3 sm:py-1 bg-court-green/10 text-court-green text-[10px] sm:text-xs font-medium rounded-full">
                    {testimonials[activeIndex].timeline}
                  </div>
                </div>
              </div>

              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center gap-0.5 sm:gap-1 mb-2 sm:mb-3 md:mb-4 justify-center md:justify-start">
                  {Array.from({ length: testimonials[activeIndex].rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 fill-tennis-yellow text-tennis-yellow"
                    />
                  ))}
                </div>

                {/* Highlight */}
                <div className="inline-block px-2.5 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-tennis-yellow/20 rounded-full text-[10px] sm:text-xs md:text-sm font-medium text-charcoal mb-2 sm:mb-3 md:mb-4">
                  {testimonials[activeIndex].highlight}
                </div>

                <p className="text-sm xs:text-base sm:text-lg md:text-xl text-charcoal leading-relaxed">
                  "{testimonials[activeIndex].content}"
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-4 sm:mt-6 md:mt-8 pt-3 sm:pt-4 md:pt-6 border-t border-border">
              {/* Dots */}
              <div className="flex gap-1 sm:gap-1.5 md:gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2 sm:h-2.5 md:h-3 rounded-full transition-all duration-300 ${
                      index === activeIndex
                        ? "bg-court-green w-5 sm:w-6 md:w-8"
                        : "bg-border w-2 sm:w-2.5 md:w-3 hover:bg-muted-foreground"
                    }`}
                  />
                ))}
              </div>

              {/* Navigation buttons */}
              <div className="flex gap-1.5 sm:gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevTestimonial}
                  className="rounded-xl border-border hover:bg-court-green hover:text-white hover:border-court-green bg-transparent w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11"
                >
                  <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextTestimonial}
                  className="rounded-xl border-border hover:bg-court-green hover:text-white hover:border-court-green bg-transparent w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11"
                >
                  <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Mini testimonial cards */}
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4 mt-4 sm:mt-6 md:mt-8 reveal">
          {testimonials.map((t, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`p-2.5 xs:p-3 sm:p-4 rounded-lg sm:rounded-xl md:rounded-2xl text-left transition-all duration-300 ${
                index === activeIndex
                  ? "bg-court-green text-white shadow-lg scale-[1.02] sm:scale-105"
                  : "bg-card border border-border hover:border-court-green"
              }`}
            >
              <div
                className={`text-xs sm:text-sm font-medium truncate ${index === activeIndex ? "text-white" : "text-charcoal"}`}
              >
                {t.name}
              </div>
              <div
                className={`text-[10px] sm:text-xs ${index === activeIndex ? "text-white/70" : "text-muted-foreground"}`}
              >
                {t.timeline}
              </div>
            </button>
          ))}
        </div>

        {/* Video testimonial placeholder */}
        <div className="mt-8 sm:mt-12 md:mt-16 max-w-2xl mx-auto reveal">
          <div className="bg-muted/50 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 text-center border border-dashed border-border">
            <p className="text-xs sm:text-sm text-muted-foreground mb-1 sm:mb-2">Video Testimonials Coming Soon</p>
            <a 
              href="https://www.instagram.com/offcourtz/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[10px] sm:text-xs text-court-green hover:underline font-medium"
            >
              Follow us on Instagram for video success stories
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
