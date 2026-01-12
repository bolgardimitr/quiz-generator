import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLanguage } from '../../i18n/LanguageContext'
import LanguageSelector from '../ui/LanguageSelector'

/**
 * Хедер приложения
 */
export default function Header() {
  const { t } = useLanguage()

  return (
    <header className="relative z-20">
      <div className="container mx-auto px-4 py-4">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between"
        >
          <Link 
            to="/" 
            className="inline-flex items-center gap-3 group"
          >
            {/* Логотип */}
            <motion.div
              className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-2xl shadow-lg"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              🎯
            </motion.div>

            {/* Название */}
            <div className="hidden sm:block">
              <h1 className="font-display font-bold text-xl text-white text-shadow">
                {t.APP_NAME}
              </h1>
              <p className="text-white/70 text-sm">
                {t.APP_SUBTITLE}
              </p>
            </div>
          </Link>

          {/* Селектор языка */}
          <LanguageSelector />
        </motion.div>
      </div>
    </header>
  )
}

