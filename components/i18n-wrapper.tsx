"use client"

import { I18nProvider, en, nl } from "@/lib/i18n"
import type { ReactNode } from "react"

export function I18nWrapper({ children }: { children: ReactNode }) {
  return (
    <I18nProvider translations={{ en, nl }}>
      {children}
    </I18nProvider>
  )
}
