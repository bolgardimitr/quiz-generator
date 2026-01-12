import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Quiz } from '../../data/types'
import { useLanguage } from '../../i18n/LanguageContext'
import Card from '../ui/Card'

interface QuizCardProps {
  quiz: Quiz
  index: number
}

/**
 * Карточка квиза на главной странице
 */
export default function QuizCard({ quiz, index }: QuizCardProps) {
  const { t } = useLanguage()
  const questionsCount = quiz.questions.length
  const estimatedTime = Math.ceil(questionsCount * 0.5) // ~30 сек на вопрос

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: 'easeOut',
      }}
    >
      <Link to={`/quiz/${quiz.id}`} className="h-full flex">
        <Card 
          clickable 
          hoverable 
          className="h-full overflow-hidden group flex flex-col"
          padding="none"
        >
          {/* Обложка */}
          <div 
            className="h-40 sm:h-48 flex items-center justify-center relative overflow-hidden flex-shrink-0"
            style={{ 
              background: `linear-gradient(135deg, ${quiz.backgroundColor}, ${quiz.accentColor})`,
            }}
          >
            {/* Декоративные круги */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full" />
            <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-white/10 rounded-full" />
            
            {/* Эмодзи */}
            <motion.span 
              className="text-7xl sm:text-8xl filter drop-shadow-lg"
              whileHover={{ scale: 1.2, rotate: 10 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {quiz.emoji}
            </motion.span>
          </div>

          {/* Контент - растягивается для выравнивания кнопок */}
          <div className="p-5 flex-grow flex flex-col">
            <h3 className="font-display font-bold text-lg text-white mb-1 group-hover:text-white/90">
              {quiz.title}
            </h3>
            <p className="text-white/70 text-sm mb-4">
              {quiz.subtitle}
            </p>

            {/* Метаинформация */}
            <div className="flex items-center gap-4 text-white/50 text-sm mt-auto">
              <span className="flex items-center gap-1">
                ❓ {questionsCount} {t.QUESTIONS_COUNT}
              </span>
              <span className="flex items-center gap-1">
                ⏱️ ~{estimatedTime} {t.MINUTES}
              </span>
            </div>
          </div>

          {/* Кнопка - всегда внизу */}
          <div className="px-5 pb-5 flex-shrink-0">
            <div 
              className="w-full py-3 rounded-xl text-center font-display font-semibold text-white transition-all group-hover:scale-[1.02]"
              style={{ backgroundColor: quiz.accentColor }}
            >
              {t.START_QUIZ} →
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  )
}

