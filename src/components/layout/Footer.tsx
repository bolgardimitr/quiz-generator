import { motion } from 'framer-motion'
import { useLanguage } from '../../i18n/LanguageContext'

/**
 * Футер приложения
 */
export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="relative z-20 py-6">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-white/60 text-sm">
            {t.MADE_WITH_LOVE}
          </p>
          <p className="text-white/40 text-xs mt-1">
            © 2024 Quiz Generator
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

