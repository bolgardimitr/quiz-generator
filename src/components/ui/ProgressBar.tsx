import { motion } from 'framer-motion'
import { useLanguage } from '../../i18n/LanguageContext'

interface ProgressBarProps {
  /** Текущий вопрос (1-based) */
  current: number
  /** Общее количество вопросов */
  total: number
  /** Цвет прогресс-бара */
  color?: string
  /** Показывать текст прогресса */
  showText?: boolean
}

/**
 * Анимированный прогресс-бар для квиза
 */
export default function ProgressBar({
  current,
  total,
  color = '#5D8C3E',
  showText = true,
}: ProgressBarProps) {
  const { t } = useLanguage()
  const progress = (current / total) * 100

  return (
    <div className="w-full">
      {/* Текст прогресса */}
      {showText && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-white/80 text-sm font-medium">
            {t.QUESTION_WORD} {current} {t.QUESTION_OF} {total}
          </span>
          <span className="text-white/60 text-sm">
            {Math.round(progress)}%
          </span>
        </div>
      )}

      {/* Полоса прогресса */}
      <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ 
            duration: 0.5, 
            ease: 'easeOut',
          }}
        />
      </div>

      {/* Декоративные точки */}
      <div className="flex justify-between mt-1 px-1">
        {Array.from({ length: total }, (_, i) => (
          <motion.div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i < current ? 'bg-white' : 'bg-white/30'
            }`}
            initial={{ scale: 0 }}
            animate={{ scale: i < current ? 1 : 0.7 }}
            transition={{ delay: i * 0.05 }}
          />
        ))}
      </div>
    </div>
  )
}

