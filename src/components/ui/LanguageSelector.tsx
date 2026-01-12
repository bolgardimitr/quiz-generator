import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage, Language } from '../../i18n/LanguageContext'

/**
 * Компонент выбора языка
 */
export default function LanguageSelector() {
  const { language, setLanguage, languageNames, languageFlags, availableLanguages } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Закрываем при клике вне компонента
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang)
    setIsOpen(false)
  }

  // Защита от ошибок
  if (!language || !languageFlags || !languageNames) {
    return null
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 hover:bg-white/20 transition-all text-white text-sm font-medium"
        aria-label="Select language"
      >
        <span className="text-lg">{languageFlags[language] || '🌐'}</span>
        <span className="hidden sm:inline">{languageNames[language] || 'Language'}</span>
        <span className="text-white/70">▼</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full right-0 mt-2 bg-white/10 backdrop-blur-md rounded-lg border border-white/20 shadow-xl overflow-hidden z-50 min-w-[180px]"
          >
            {availableLanguages.map((lang) => (
              <button
                key={lang}
                onClick={() => handleLanguageChange(lang)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-white/20 transition-colors ${
                  language === lang ? 'bg-white/20' : ''
                }`}
              >
                <span className="text-xl">{languageFlags[lang]}</span>
                <span className="text-white text-sm font-medium">{languageNames[lang]}</span>
                {language === lang && (
                  <span className="ml-auto text-white/70">✓</span>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

