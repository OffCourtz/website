import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { I18nWrapper } from "@/components/i18n-wrapper"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })
const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "OffCourtz - AI Tennis Coaching | Analyse. Fix. Improve.",
  description:
    "Democratising top-tier tennis coaching with realtime, explainable AI. Get better every ball with personalized feedback. Download free on iOS and Android.",
  keywords: ["tennis coaching", "AI tennis", "tennis app", "learn tennis", "tennis technique", "tennis lessons"],
  openGraph: {
    title: "OffCourtz - AI Tennis Coaching",
    description: "Get better every ball with realtime AI coaching. Download free.",
    type: "website",
  },
  generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#1E5631",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`font-sans antialiased`}>
        <I18nWrapper>
          {children}
        </I18nWrapper>
        <Analytics />
      </body>
    </html>
  )
}
