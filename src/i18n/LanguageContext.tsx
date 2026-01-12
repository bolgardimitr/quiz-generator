import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Language, translations, languageNames, languageFlags } from './translations'

// Экспортируем Language для использования в других компонентах
export type { Language }

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: typeof translations.ru
  languageNames: typeof languageNames
  languageFlags: typeof languageFlags
  availableLanguages: Language[]
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const LANGUAGE_STORAGE_KEY = 'quiz-language'
const DEFAULT_LANGUAGE: Language = 'ru'

/**
 * Автоопределение языка пользователя
 */
function detectLanguage(): Language {
  // Проверяем сохраненный язык
  const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY)
  if (saved && saved in translations) {
    return saved as Language
  }

  // Определяем язык браузера
  const browserLang = navigator.language || (navigator as any).userLanguage || ''
  const langCode = browserLang.split('-')[0].toLowerCase()

  // Маппинг языков браузера на наши коды
  const langMap: Record<string, Language> = {
    'ru': 'ru',
    'en': 'en',
    'es': 'es',
    'pt': 'pt',
    'fr': 'fr',
    'de': 'de',
  }

  if (langCode in langMap) {
    return langMap[langCode]
  }

  // По умолчанию русский
  return DEFAULT_LANGUAGE
}

interface LanguageProviderProps {
  children: ReactNode
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<Language>(() => detectLanguage())

  useEffect(() => {
    try {
      // Сохраняем язык при изменении
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
      // Все поддерживаемые языки используют LTR
      document.documentElement.dir = 'ltr'
    } catch (error) {
      console.error('Error setting language:', error)
    }
  }, [language])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
  }

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language] || translations[DEFAULT_LANGUAGE],
    languageNames,
    languageFlags,
    availableLanguages: Object.keys(translations) as Language[],
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

