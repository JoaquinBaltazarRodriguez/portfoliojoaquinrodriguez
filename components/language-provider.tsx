'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { translations, type Language } from '@/lib/translations'

const LANGUAGE_KEY = 'joaquin-rodriguez-language'

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  t: (typeof translations)[Language]
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('es')
  const [preferenceLoaded, setPreferenceLoaded] = useState(false)

  useEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem(LANGUAGE_KEY)
      if (savedLanguage === 'en' || savedLanguage === 'es') setLanguage(savedLanguage)
    } catch {
      setLanguage('es')
    } finally {
      setPreferenceLoaded(true)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    if (preferenceLoaded) {
      try {
        window.localStorage.setItem(LANGUAGE_KEY, language)
      } catch {
        // Language switching remains available when browser storage is blocked.
      }
    }

    const frame = window.requestAnimationFrame(() => {
      document.querySelector('meta[name="description"]')?.setAttribute('content', translations[language].metadataDescription)
      document.querySelector('meta[property="og:title"]')?.setAttribute('content', translations[language].metadataTitle)
      document.querySelector('meta[property="og:description"]')?.setAttribute('content', translations[language].metadataDescription)
    })
    return () => window.cancelAnimationFrame(frame)
  }, [language, preferenceLoaded])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      <title>{translations[language].metadataTitle}</title>
      <meta property="og:title" content={translations[language].metadataTitle} />
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
