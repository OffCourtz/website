"use client"

import { useState, useEffect } from "react"
import { Download, Smartphone, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.offcourtz&utm_source=emea_Med"
const APP_STORE_URL = "https://apps.apple.com/gb/app/offcourtz/id6456525563"

export function FloatingDownloadButton() {
  const [isMobile, setIsMobile] = useState(false)
  const [showPopup, setShowPopup] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      const userAgent = navigator.userAgent || navigator.vendor
      const isIOS = /iPad|iPhone|iPod/.test(userAgent)
      const isAndroid = /android/i.test(userAgent)
      setIsMobile(isIOS || isAndroid)
    }
    checkMobile()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleMobileDownload = () => {
    const userAgent = navigator.userAgent || navigator.vendor
    const isIOS = /iPad|iPhone|iPod/.test(userAgent)
    if (isIOS) {
      window.location.href = APP_STORE_URL
    } else {
      window.location.href = PLAY_STORE_URL
    }
  }

  if (!isVisible) return null

  return (
    <>
      {/* Floating button */}
      <div className="fixed bottom-6 right-6 z-50">
        {isMobile ? (
          <Button
            className="bg-court-green hover:bg-court-green/90 text-white h-12 px-6 rounded-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 font-semibold gap-2"
            onClick={handleMobileDownload}
          >
            <Download className="w-5 h-5" />
            Download App
          </Button>
        ) : (
          <Button
            className="bg-court-green hover:bg-court-green/90 text-white h-12 px-6 rounded-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 font-semibold gap-2"
            onClick={() => setShowPopup(true)}
          >
            <Download className="w-5 h-5" />
            Download App
          </Button>
        )}
      </div>

      {/* Desktop popup */}
      {showPopup && !isMobile && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowPopup(false)}>
          <div 
            className="bg-background rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
            
            <div className="text-center">
              <h3 className="text-2xl font-heading font-bold text-charcoal mb-2">Download OffCourtz</h3>
              <div className="flex flex-col items-center gap-4 py-6">
                <div className="flex flex-col items-center gap-3">
                  <Smartphone className="w-8 h-8 text-court-green" />
                  <p className="text-sm text-muted-foreground text-center">
                    Scan the QR code with your phone to download
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 w-full">
                  {/* App Store QR */}
                  <div className="flex flex-col items-center gap-3">
                    <div className="bg-white p-3 rounded-xl shadow-lg">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(APP_STORE_URL)}`}
                        alt="App Store QR Code"
                        width={100}
                        height={100}
                        className="rounded-lg"
                      />
                    </div>
                    <Button
                      className="w-full bg-charcoal hover:bg-charcoal/90 text-white gap-2 h-10 rounded-xl font-semibold text-sm"
                      asChild
                    >
                      <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                        </svg>
                        App Store
                      </a>
                    </Button>
                  </div>
                  {/* Play Store QR */}
                  <div className="flex flex-col items-center gap-3">
                    <div className="bg-white p-3 rounded-xl shadow-lg">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${encodeURIComponent(PLAY_STORE_URL)}`}
                        alt="Play Store QR Code"
                        width={100}
                        height={100}
                        className="rounded-lg"
                      />
                    </div>
                    <Button
                      className="w-full bg-court-green hover:bg-court-green/90 text-white gap-2 h-10 rounded-xl font-semibold text-sm"
                      asChild
                    >
                      <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z"/>
                        </svg>
                        Play Store
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
