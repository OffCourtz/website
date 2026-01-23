"use client"

import { useEffect } from "react"

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.offcourtz&pcampaignid=web_share"
const APP_STORE_URL = "https://apps.apple.com/gb/app/offcourtz/id6456525563"

export default function DownloadPage() {
  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor
    const isIOS = /iPad|iPhone|iPod/.test(userAgent)
    const isAndroid = /android/i.test(userAgent)
    
    if (isIOS) {
      window.location.href = APP_STORE_URL
    } else if (isAndroid) {
      window.location.href = PLAY_STORE_URL
    } else {
      // Desktop - redirect to homepage with download section
      window.location.href = "/#download"
    }
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center p-8">
        <div className="w-16 h-16 border-4 border-court-green border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <h1 className="text-2xl font-heading font-bold text-charcoal mb-2">Redirecting...</h1>
        <p className="text-muted-foreground">Taking you to the app store</p>
      </div>
    </div>
  )
}
