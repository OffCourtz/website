"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ChevronDown, MessageCircle, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.offcourtz&pcampaignid=web_share"
const APP_STORE_URL = "https://apps.apple.com/gb/app/offcourtz/id6456525563"

const faqs = [
  {
    question: "How accurate is the AI analysis really?",
    answer:
      "Very accurate. Our AI was trained on thousands of tennis swings from beginners to pros, analyzing 20+ technique parameters per shot. It catches subtle issues that even experienced coaches might miss in real-time. The frame-by-frame analysis means nothing escapes detection—grip angle, hip rotation, follow-through, contact point, and more.",
  },
  {
    question: "What shots can I analyze?",
    answer:
      "Currently: Serve, Forehand, Single-handed Backhand, Two-handed Backhand, Forehand Volley, Backhand Volley, and Overhead Smash. We're adding more shot types regularly based on user feedback. Each shot type has its own specialized analysis model.",
  },
  {
    question: "Do I need special equipment to record?",
    answer:
      "Just your phone! For best results, use a tripod or ask a friend to hold the camera. Record from a side angle so the AI can clearly see your technique. Natural lighting works best.",
  },
  {
    question: "How is this different from other tennis apps?",
    answer:
      "Most apps drown you in stats that mean nothing or focus on fitness over technique. OffCourtz is technique-first: real AI video analysis, 20+ scored parameters, and 900+ exercises matched to YOUR specific weaknesses. Fast, secure processing with results in seconds.",
  },
  {
    question: "Where is the app available?",
    isRich: true,
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Absolutely. No contracts, no hoops, no guilt trips. Cancel with one tap in the app. If you're on a paid plan, you keep access until your billing period ends. We want you to stay because you love us, not because we trapped you.",
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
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
    <section id="faq" ref={sectionRef} className="py-16 sm:py-24 md:py-32 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-5 gap-8 sm:gap-12 lg:gap-20">
          {/* Left side */}
          <div className="lg:col-span-2 reveal">
            <span className="inline-block px-3 sm:px-4 py-2 rounded-full bg-tennis-yellow/20 text-charcoal text-xs sm:text-sm font-medium mb-4 sm:mb-6">
              Got Questions?
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-charcoal mb-4 sm:mb-6">
              Let's Clear
              <br />
              <span className="gradient-text">Things Up</span>
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8">
              Still curious? Here are the questions we get asked most by players considering OffCourtz.
            </p>

            <div className="bg-card rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-lg border border-border/50">
              <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-court-green flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-charcoal text-sm sm:text-base">More questions?</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground">We're here to help</p>
                </div>
              </div>
              <Button asChild className="bg-court-green hover:bg-court-green/90 text-white h-10 px-4 rounded-xl font-medium gap-2">
                <Link href="/faq#contact">
                  Contact Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right side - Accordion */}
          <div className="lg:col-span-3 space-y-3 sm:space-y-4 reveal">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`bg-card rounded-xl sm:rounded-2xl shadow-lg border transition-all duration-300 overflow-hidden ${
                  openIndex === index ? "border-court-green" : "border-border/50"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 sm:p-6 text-left"
                >
                  <h3
                    className={`font-heading font-semibold pr-4 sm:pr-8 transition-colors text-sm sm:text-base ${
                      openIndex === index ? "text-court-green" : "text-charcoal"
                    }`}
                  >
                    {faq.question}
                  </h3>
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl ${openIndex === index ? "bg-court-green" : "bg-muted"} flex items-center justify-center shrink-0 transition-all`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 ${
                        openIndex === index ? "rotate-180 text-white" : "text-charcoal"
                      }`}
                    />
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openIndex === index ? "max-h-96" : "max-h-0"
                  }`}
                >
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                    <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                      {faq.isRich ? (
                        <>
                          OffCourtz is now live and available worldwide on both the{" "}
                          <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="text-court-green hover:underline font-medium">
                            App Store
                          </a>{" "}
                          and{" "}
                          <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="text-court-green hover:underline font-medium">
                            Google Play Store
                          </a>
                          ! Download it today and start improving your tennis technique with AI-powered coaching.
                        </>
                      ) : (
                        faq.answer
                      )}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* View All FAQs Button */}
            <div className="pt-4 sm:pt-6">
              <Button asChild variant="outline" className="w-full h-12 rounded-xl font-semibold gap-2 border-court-green text-court-green hover:bg-court-green hover:text-white bg-transparent">
                <Link href="/faq">
                  View All FAQs & Contact Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
