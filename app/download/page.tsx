"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.offcourtz&utm_source=emea_Med"
const APP_STORE_URL = "https://apps.apple.com/gb/app/offcourtz/id6456525563"

export default function DownloadPage() {
  const [redirecting, setRedirecting] = useState(true)
  const [storeUrl, setStoreUrl] = useState<string | null>(null)

  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor
    const isIOS = /iPad|iPhone|iPod/.test(userAgent)
    const isAndroid = /android/i.test(userAgent)
    
    if (isIOS) {
      setStoreUrl(APP_STORE_URL)
      window.location.replace(APP_STORE_URL)
    } else if (isAndroid) {
      setStoreUrl(PLAY_STORE_URL)
      window.location.replace(PLAY_STORE_URL)
    } else {
      // Desktop - show download options
      setRedirecting(false)
    }
  }, [])

  if (redirecting && storeUrl) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center p-8">
          <div className="w-16 h-16 border-4 border-court-green border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <h1 className="text-2xl font-heading font-bold text-charcoal mb-2">Redirecting...</h1>
          <p className="text-muted-foreground mb-4">Taking you to the app store</p>
          <p className="text-sm text-muted-foreground">
            If you are not redirected,{" "}
            <a href={storeUrl} className="text-court-green hover:underline font-medium">
              click here
            </a>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center p-8 max-w-md">
        <img 
          src="/images/logo-light-mode.png"
          alt="OffCourtz Logo"
          className="w-20 h-20 mx-auto mb-6"
        />
        <h1 className="text-3xl font-heading font-bold text-charcoal mb-4">Download OffCourtz</h1>
        <p className="text-muted-foreground mb-8">
          Choose your platform to download the app
        </p>
        <div className="flex flex-col gap-3">
          <Button
            className="bg-charcoal hover:bg-charcoal/90 text-white gap-2 rounded-xl h-12"
            asChild
          >
            <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              Download on App Store
            </a>
          </Button>
          <Button
            className="bg-court-green hover:bg-court-green/90 text-white gap-2 rounded-xl h-12"
            asChild
          >
            <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
              </svg>
              Download on Play Store
            </a>
          </Button>
        </div>
        <Link href="/" className="text-court-green hover:underline text-sm mt-6 inline-block">
          Back to home
        </Link>
      </div>
    </div>
  )
}
