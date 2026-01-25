"use client"

import React from "react"
import { useState, useRef } from "react"
import Link from "next/link"
import { ArrowLeft, ChevronDown, Send, MessageCircle, User, Mail, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.offcourtz&utm_source=emea_Med"
const APP_STORE_URL = "https://apps.apple.com/gb/app/offcourtz/id6456525563"

type FAQ = {
  question: string
  answer?: string
  isRich?: boolean
  isCommunity?: boolean
}

const faqs: FAQ[] = [
  {
    question: "What is OffCourtz and how does it work?",
    answer:
      "OffCourtz is an advanced motion analysis application designed for tennis players and coaches. Players simply record their tennis shots and OffCourtz provides instant feedback, including recommended exercises, to help them improve.",
  },
  {
    question: "What do I need to use OffCourtz?",
    answer:
      "To use the app, you just need a smartphone or tablet with a camera (iPhone on iOS 18, iPad on iPadOS 18, or Android phone) and a person to record your shot or a piece of equipment to mount your device, such as a phone holder on a tripod.",
  },
  {
    question: "How accurate is the analysis?",
    answer:
      "OffCourtz uses cutting-edge artificial intelligence to provide precise and reliable shot tracking. The AI compares player movements with professional strokes, analyzing shot angles and ball toss consistency. The AI model consistently improves with new data to ensure the best accuracy.",
  },
  {
    question: "What shots can I analyze?",
    answer:
      "Currently: Serve, Forehand, Single-handed Backhand, Two-handed Backhand, Forehand Volley, Backhand Volley, and Overhead Smash. We're adding more shot types regularly based on user feedback. Each shot type has its own specialized analysis model.",
  },
  {
    question: "Can I analyze pre-recorded footage?",
    answer:
      "Yes! OffCourtz allows users to both upload pre-recorded tennis shot videos from their phone library or record a tennis shot video directly within the app.",
  },
  {
    question: "Who can see my recordings?",
    answer: "Your video stays private.",
  },
  {
    question: "Do I need special equipment to record?",
    answer:
      "Just your phone! For best results, use a tripod or ask a friend to hold the camera. Record from a side angle so the AI can clearly see your technique. Natural lighting works best.",
  },
  {
    question: "How do I record the best video for analysis?",
    answer:
      "For best results: use a tripod or ask a friend to hold your phone steady. Position the camera at a side angle (perpendicular to the baseline). Make sure there's good lighting and you're fully visible in the frame. Record in landscape mode for optimal analysis.",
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
    question: "Is there a free trial?",
    answer:
      "Yes! You get 3 free video analyses to try out the app and see how it works before committing to a subscription. No credit card required to start.",
  },
  {
    question: "Why €9.99/month? How can you offer this so cheap?",
    answer:
      "Because AI coaching at scale costs a fraction of human coaching. A traditional coach charges €50-100/hour. We believe everyone deserves access to quality tennis instruction, not just those who can afford €200+/month. €9.99 lets us build a sustainable business while keeping coaching accessible.",
  },
  {
    question: "What is the refund policy?",
    answer:
      "We want you to love your OffCourtz experience. If you're not completely satisfied, please contact us. We will issue a full refund within 30 days of your subscription start date for any reason.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Absolutely. No contracts, no hoops, no guilt trips. Cancel with one tap in the app. If you're on a paid plan, you keep access until your billing period ends. We want you to stay because you love us, not because we trapped you.",
  },
  {
    question: "How do I get involved with the OffCourtz community?",
    isCommunity: true,
  },
  {
    question: "Will OffCourtz be coming to other racket sports?",
    answer: "We are planning to expand to other racket sports in 2026. Stay tuned!",
  },
  {
    question: "How is the score calculated?",
    answer:
      "Every shot is analysed based on 20+ technical parameters. Every parameter is set by looking at the biomechanical ranges of the top players. The analysis of your shot is being compared to those optimal ranges. Based on the deviation from that range a score is calculated for each parameter. For example if your knee bend is 10% off the range, your score on that parameter will be 90. The total score is the average of all parameter scores.",
  },
  {
    question: "Why does the overlay not always look perfect?",
    answer:
      "We are constantly working to improve our AI model, our analyses and our overlays. The AI needs to calculate where on the screen to place the overlays based on the analysis and in case the player can improve a technical parameter, the AI needs to show the player how they should have performed. Sometimes the AI doesn't depict this as it should and as we would like yet, but with more training data and experience the model will get better in placing the overlays. We are updating and improving the type of overlays as well for an optimal user experience.",
  },
]

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    userType: "new",
    description: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const contactFormRef = useRef<HTMLDivElement>(null)

  const scrollToContact = () => {
    contactFormRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const subject = encodeURIComponent(`Contact Form - ${formData.userType === "existing" ? "Existing User" : "New User"}`)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nUser Type: ${formData.userType === "existing" ? "Existing User" : "New User"}\n\nMessage:\n${formData.description}`
    )
    
    window.location.href = `mailto:contact@offcourtz.com?subject=${subject}&body=${body}`
    
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 500)
  }

  return (
    <main id="top" className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-muted/30 py-8 sm:py-12 border-b border-border">
        <div className="container mx-auto px-4 sm:px-6">
          <Link 
            href="/#faq" 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-court-green transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-charcoal">
            Help & <span className="gradient-text">Support</span>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-2xl">
            Everything you need to know about OffCourtz. Can't find what you're looking for?{" "}
            <button onClick={scrollToContact} className="text-court-green hover:underline font-medium">
              Contact us
            </button>
          </p>
        </div>
      </div>

      {/* FAQs */}
      <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-card rounded-xl shadow-lg border transition-all duration-300 overflow-hidden ${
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
                    ) : faq.isCommunity ? (
                      <>
                        You can also follow us on social:{" "}
                        <a href="https://www.instagram.com/offcourtz/" target="_blank" rel="noopener noreferrer" className="text-court-green hover:underline font-medium">
                          Instagram
                        </a>
                        ,{" "}
                        <a href="https://www.tiktok.com/@offcourtz" target="_blank" rel="noopener noreferrer" className="text-court-green hover:underline font-medium">
                          TikTok
                        </a>
                        {" "}and{" "}
                        <a href="https://www.youtube.com/@OffCourtz" target="_blank" rel="noopener noreferrer" className="text-court-green hover:underline font-medium">
                          YouTube
                        </a>
                        .
                      </>
                    ) : (
                      faq.answer
                    )}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form */}
      <div ref={contactFormRef} id="contact" className="bg-muted/30 py-12 sm:py-16 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-xl bg-court-green flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-charcoal mb-2">
                Contact Us
              </h2>
              <p className="text-muted-foreground">
                Have a question or feedback? We'd love to hear from you.
              </p>
            </div>

            {isSubmitted ? (
              <div className="bg-card rounded-xl p-8 shadow-lg border border-court-green/20 text-center">
                <div className="w-16 h-16 rounded-xl bg-court-green/10 flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-court-green" />
                </div>
                <h3 className="text-xl font-heading font-bold text-charcoal mb-2">Email Client Opened!</h3>
                <p className="text-muted-foreground mb-6">
                  Please send the email from your email client. We'll get back to you as soon as possible.
                </p>
                <Button onClick={() => setIsSubmitted(false)} variant="outline" className="rounded-xl">
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-card rounded-xl p-6 sm:p-8 shadow-lg border border-border/50">
                <div className="space-y-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      Name
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="rounded-xl"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="rounded-xl"
                    />
                  </div>

                  {/* User Type */}
                  <div className="space-y-3">
                    <Label>Are you an existing user?</Label>
                    <RadioGroup
                      value={formData.userType}
                      onValueChange={(value) => setFormData({ ...formData, userType: value })}
                      className="flex gap-6"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="new" id="new" />
                        <Label htmlFor="new" className="font-normal cursor-pointer">New User</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="existing" id="existing" />
                        <Label htmlFor="existing" className="font-normal cursor-pointer">Existing User</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <Label htmlFor="description" className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      Message
                    </Label>
                    <Textarea
                      id="description"
                      placeholder="How can we help you?"
                      required
                      rows={5}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="rounded-xl resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-court-green hover:bg-court-green/90 text-white h-12 rounded-xl font-semibold gap-2"
                  >
                    {isSubmitting ? (
                      "Opening email..."
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
