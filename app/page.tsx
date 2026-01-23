import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { VideoAnalysisSection } from "@/components/video-analysis-section"
import { ComparisonSection } from "@/components/comparison-section"
import { FeaturesSection } from "@/components/features-section"
import { ExerciseLibrarySection } from "@/components/exercise-library-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { PricingSection } from "@/components/pricing-section"
import { AboutSection } from "@/components/about-section"
import { FaqSection } from "@/components/faq-section"
import { CommunitySection } from "@/components/community-section"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { FloatingDownloadButton } from "@/components/floating-download-button"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <VideoAnalysisSection />
      <ComparisonSection />
      <FeaturesSection />
      <ExerciseLibrarySection />
      <HowItWorksSection />
      <TestimonialsSection />
      <PricingSection />
      <AboutSection />
      <FaqSection />
      <CommunitySection />
      <CtaSection />
      <Footer />
      <FloatingDownloadButton />
    </main>
  )
}
