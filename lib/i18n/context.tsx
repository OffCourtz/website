"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type Language = "en" | "nl"

interface I18nContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function useI18n() {
  const context = useContext(I18nContext)
  if (!context) {
    throw new Error("useI18n must be used within an I18nProvider")
  }
  return context
}

interface I18nProviderProps {
  children: ReactNode
  translations: {
    en: Record<string, string>
    nl: Record<string, string>
  }
}

export function I18nProvider({ children, translations }: I18nProviderProps) {
  const [language, setLanguageState] = useState<Language>("en")
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    // Check localStorage first
    const savedLang = localStorage.getItem("offcourtz-language") as Language | null
    if (savedLang && (savedLang === "en" || savedLang === "nl")) {
      setLanguageState(savedLang)
      setIsInitialized(true)
      return
    }

    // Detect language from browser/region
    const detectLanguage = () => {
      const browserLang = navigator.language || (navigator as any).userLanguage
      if (browserLang) {
        const langCode = browserLang.toLowerCase().split("-")[0]
        if (langCode === "nl") {
          return "nl"
        }
      }
      return "en"
    }

    const detectedLang = detectLanguage()
    setLanguageState(detectedLang)
    setIsInitialized(true)
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem("offcourtz-language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key] || translations.en[key] || key
  }

  if (!isInitialized) {
    return null
  }

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  )
}
