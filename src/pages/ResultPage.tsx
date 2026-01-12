import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getQuizById } from '../data/quizzes'
import { QuizResult } from '../data/types'
import { useLanguage } from '../i18n/LanguageContext'
import { useTranslatedQuiz, useTranslatedResult } from '../hooks/useTranslatedQuiz'
import AnimatedBackground from '../components/ui/AnimatedBackground'
import ResultCard from '../components/quiz/ResultCard'
import ResultCardStatic from '../components/quiz/ResultCardStatic'
import Confetti from '../components/ui/Confetti'
import { generateAndDownload } from '../utils/generateShareImage'

/**
 * Страница результата квиза
 */
export default function ResultPage() {
  const { quizId } = useParams<{ quizId: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const { t, language } = useLanguage()
  const originalQuiz = getQuizById(quizId || '')
  const quiz = useTranslatedQuiz(originalQuiz, language)
  
  // Получаем результат из state навигации
  const originalResult = (location.state as { result?: QuizResult })?.result
  const result = useTranslatedResult(originalResult, language)

  const [showResult, setShowResult] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [isCalculating, setIsCalculating] = useState(true)
  const [showShareCard, setShowShareCard] = useState(false)
  const shareCardRef = useRef<HTMLDivElement>(null)

  // Редирект если нет данных
  useEffect(() => {
    if (!quiz || !result) {
      navigate('/')
    }
  }, [quiz, result, navigate])

  // Анимация "подсчёта результата"
  useEffect(() => {
    if (!result) return

    // Показываем анимацию загрузки 2 секунды
    const timer1 = setTimeout(() => {
      setIsCalculating(false)
      setShowResult(true)
    }, 2000)

    // Запускаем конфетти через 2.5 секунды
    const timer2 = setTimeout(() => {
      setShowConfetti(true)
    }, 2500)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [result])

  if (!quiz || !result) {
    return null
  }

  const handleRetry = () => {
    navigate(`/quiz/${quizId}`)
  }

  const handleOtherQuiz = () => {
    navigate('/')
  }

  const handleShare = async () => {
    setShowShareCard(true)
    
    // Ждём рендеринг статической карточки и загрузку шрифтов
    // Используем requestAnimationFrame для гарантии отрисовки
    requestAnimationFrame(() => {
      requestAnimationFrame(async () => {
        // Ждём загрузки шрифтов
        if (document.fonts && document.fonts.ready) {
          await document.fonts.ready
        }
        
        // Дополнительная задержка для загрузки стилей
        await new Promise(resolve => setTimeout(resolve, 500))
        
        // Проверяем, что элемент полностью отрендерен
        if (shareCardRef.current) {
          const element = shareCardRef.current
          // Ждём, пока элемент получит размеры
          let attempts = 0
          while ((element.offsetWidth === 0 || element.offsetHeight === 0) && attempts < 20) {
            await new Promise(resolve => setTimeout(resolve, 50))
            attempts++
          }
          
          // Дополнительная проверка, что элемент видим
          if (element.offsetWidth > 0 && element.offsetHeight > 0) {
            await generateAndDownload(
              element,
              `${quiz.id}-result.png`
            )
          }
        }
        setShowShareCard(false)
      })
    })
  }

  return (
    <div className="min-h-screen relative">
      {/* Анимированный фон */}
      <AnimatedBackground 
        colors={[result.character.color, quiz.accentColor, quiz.backgroundColor]}
        showParticles={true}
        particleCount={30}
      />

      {/* Конфетти */}
      <Confetti active={showConfetti} count={60} />

      {/* Контент */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {/* Анимация загрузки */}
          {isCalculating && (
            <motion.div
              key="calculating"
              className="flex flex-col items-center justify-center min-h-[60vh]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Крутящиеся эмодзи */}
              <motion.div
                className="text-7xl mb-8"
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.2, 1],
                }}
                transition={{ 
                  rotate: { duration: 2, repeat: Infinity, ease: 'linear' },
                  scale: { duration: 1, repeat: Infinity },
                }}
              >
                🎰
              </motion.div>

              {/* Текст */}
              <motion.p
                className="text-white text-xl font-display font-bold text-shadow"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                {t.CALCULATING}
              </motion.p>

              {/* Случайные персонажи */}
              <motion.div className="flex gap-4 mt-6">
                {quiz.characters.slice(0, 3).map((char, i) => (
                  <motion.span
                    key={char.id}
                    className="text-4xl"
                    animate={{ 
                      y: [0, -10, 0],
                      opacity: [0.3, 1, 0.3],
                    }}
                    transition={{ 
                      duration: 0.8, 
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  >
                    {char.emoji}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          )}

          {/* Результат */}
          {showResult && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', duration: 0.6 }}
            >
              <ResultCard
                result={result}
                onRetry={handleRetry}
                onOtherQuiz={handleOtherQuiz}
                onShare={handleShare}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Скрытая карточка для шеринга (статическая версия без анимаций) */}
      {showShareCard && (
        <div 
          style={{
            position: 'fixed',
            left: '-9999px',
            top: 0,
            width: '500px',
            height: 'auto',
            opacity: 1,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          <div ref={shareCardRef}>
            <ResultCardStatic
              result={result}
            />
          </div>
        </div>
      )}
    </div>
  )
}

