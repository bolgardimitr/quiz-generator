import { motion } from 'framer-motion'
import { QuizResult } from '../../data/types'
import { useLanguage } from '../../i18n/LanguageContext'
import Card from '../ui/Card'
import Button from '../ui/Button'

interface ResultCardProps {
  result: QuizResult
  onRetry?: () => void
  onOtherQuiz?: () => void
  onShare?: () => void
  hideButtons?: boolean
}

/**
 * Карточка с результатом квиза
 */
export default function ResultCard({
  result,
  onRetry,
  onOtherQuiz,
  onShare,
  hideButtons = false,
}: ResultCardProps) {
  const { t } = useLanguage()
  const { character, quiz, percentage } = result

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="w-full max-w-md mx-auto"
    >
      <Card variant="glass" padding="lg" className="text-center">
        {/* Заголовок */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-white/70 text-sm mb-2">{t.YOUR_CHARACTER}</p>
        </motion.div>

        {/* Персонаж */}
        <motion.div
          className="mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
        >
          {/* Изображение/эмодзи персонажа */}
          <div 
            className="w-32 h-32 mx-auto rounded-full flex items-center justify-center text-7xl mb-4 shadow-2xl"
            style={{ 
              background: `linear-gradient(135deg, ${character.color}, ${quiz.accentColor})`,
            }}
          >
            {character.emoji}
          </div>

          {/* Имя персонажа */}
          <h2 className="font-display font-bold text-3xl text-white text-shadow mb-2">
            {character.name}
          </h2>

          {/* Процент совпадения */}
          <div 
            className="inline-block px-4 py-1 rounded-full text-sm font-medium"
            style={{ backgroundColor: `${character.color}40` }}
          >
            <span className="text-white">{percentage}% {t.MATCH_PERCENT}</span>
          </div>
        </motion.div>

        {/* Описание */}
        <motion.p
          className="text-white/80 text-base leading-relaxed mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {character.description}
        </motion.p>

        {/* Черты характера */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-white/50 text-xs uppercase tracking-wide mb-3">
            {t.TRAITS_TITLE}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {character.traits.map((trait, index) => (
              <motion.span
                key={trait}
                className="px-3 py-1 bg-white/10 rounded-full text-white/90 text-sm"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                {trait}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Цитата */}
        <motion.blockquote
          className="text-white/60 italic text-sm border-l-2 border-white/30 pl-4 mb-8 text-left"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          "{character.quote}"
        </motion.blockquote>

        {/* Кнопки */}
        {!hideButtons && (
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Button
              fullWidth
              themeColor={character.color}
              onClick={onShare}
              className="animate-pulse"
            >
              📤 {t.SHARE}
            </Button>

            <div className="flex gap-3">
              <Button
                variant="secondary"
                fullWidth
                onClick={onRetry}
              >
                🔄 {t.RETRY_QUIZ}
              </Button>
              <Button
                variant="ghost"
                fullWidth
                onClick={onOtherQuiz}
              >
                📋 {t.OTHER_QUIZ}
              </Button>
            </div>
          </motion.div>
        )}
      </Card>
    </motion.div>
  )
}

