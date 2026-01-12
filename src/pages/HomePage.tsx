import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../i18n/LanguageContext'
import { quizzes } from '../data/quizzes'
import { translateQuiz } from '../i18n/quizTranslations'
import AnimatedBackground from '../components/ui/AnimatedBackground'
import QuizCard from '../components/quiz/QuizCard'

/**
 * Главная страница с выбором квизов
 */
export default function HomePage() {
  const { t, language } = useLanguage()
  
  // Переводим все квизы
  const translatedQuizzes = useMemo(() => {
    return quizzes.map(quiz => translateQuiz(quiz, language))
  }, [language])

  return (
    <div className="min-h-screen relative">
      {/* Анимированный фон */}
      <AnimatedBackground 
        colors={['#667eea', '#764ba2', '#f093fb', '#f5576c']}
        showParticles={true}
        particleCount={25}
      />

      {/* Контент */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Заголовок */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1 
            className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-white text-shadow-lg mb-4"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            {t.HOME_TITLE}
          </motion.h1>
          <motion.p 
            className="text-white/80 text-lg sm:text-xl max-w-md mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {t.HOME_SUBTITLE}
          </motion.p>
        </motion.div>

        {/* Сетка квизов */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 max-w-6xl mx-auto items-stretch">
          {translatedQuizzes.map((quiz, index) => (
            <QuizCard 
              key={quiz.id} 
              quiz={quiz} 
              index={index} 
            />
          ))}
        </div>

        {/* Декоративный текст */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-white/50 text-sm">
            🎮 {t.HOME_SUBTITLE}
          </p>
        </motion.div>
      </div>
    </div>
  )
}

