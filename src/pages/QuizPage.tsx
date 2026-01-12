import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getQuizById } from '../data/quizzes'
import { useQuiz } from '../hooks/useQuiz'
import { useLanguage } from '../i18n/LanguageContext'
import { useTranslatedQuiz } from '../hooks/useTranslatedQuiz'
import AnimatedBackground from '../components/ui/AnimatedBackground'
import ProgressBar from '../components/ui/ProgressBar'
import QuestionCard from '../components/quiz/QuestionCard'
import Button from '../components/ui/Button'

/**
 * Страница прохождения квиза
 */
export default function QuizPage() {
  const { quizId } = useParams<{ quizId: string }>()
  const navigate = useNavigate()
  const { t, language } = useLanguage()
  const originalQuiz = getQuizById(quizId || '')
  const quiz = useTranslatedQuiz(originalQuiz, language)
  
  const {
    currentQuestion,
    isComplete,
    result,
    answerQuestion,
    goBack,
    canGoBack,
  } = useQuiz(quiz)

  // Редирект если квиз не найден
  useEffect(() => {
    if (!quiz) {
      navigate('/')
    }
  }, [quiz, navigate])

  // Редирект на страницу результата
  useEffect(() => {
    if (isComplete && result) {
      // Небольшая задержка для эффекта
      const timer = setTimeout(() => {
        navigate(`/result/${quizId}`, { state: { result } })
      }, 300)
      return () => clearTimeout(timer)
    }
  }, [isComplete, result, quizId, navigate])

  if (!quiz) {
    return null
  }

  const currentQuestionData = quiz.questions[currentQuestion]

  return (
    <div className="min-h-screen relative">
      {/* Анимированный фон */}
      <AnimatedBackground 
        colors={[quiz.backgroundColor, quiz.accentColor, quiz.backgroundColor]}
        showParticles={true}
        particleCount={20}
      />

      {/* Контент */}
      <div className="relative z-10 container mx-auto px-4 py-6">
        {/* Верхняя панель */}
        <motion.div
          className="max-w-2xl mx-auto mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Кнопка назад */}
          <div className="flex items-center justify-between mb-4">
            <AnimatePresence>
              {canGoBack && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={goBack}
                  >
                    ← {t.BACK_BUTTON}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Название квиза */}
            <motion.span 
              className="text-white/70 text-sm font-medium"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {quiz.emoji} {quiz.title}
            </motion.span>
          </div>

          {/* Прогресс-бар */}
          <ProgressBar
            current={currentQuestion + 1}
            total={quiz.questions.length}
            color={quiz.accentColor}
          />
        </motion.div>

        {/* Вопрос */}
        <AnimatePresence mode="wait">
          {currentQuestionData && (
            <QuestionCard
              key={currentQuestionData.id}
              question={currentQuestionData}
              questionNumber={currentQuestion + 1}
              totalQuestions={quiz.questions.length}
              onAnswer={(answerId) => {
                // Небольшая задержка для визуального эффекта
                setTimeout(() => {
                  answerQuestion(answerId)
                }, 200)
              }}
              accentColor={quiz.accentColor}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

