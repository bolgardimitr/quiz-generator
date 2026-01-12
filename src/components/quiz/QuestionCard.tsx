import { motion } from 'framer-motion'
import { Question } from '../../data/types'
import { useLanguage } from '../../i18n/LanguageContext'
import AnswerOption from './AnswerOption'

interface QuestionCardProps {
  question: Question
  questionNumber: number
  totalQuestions: number
  onAnswer: (answerId: string) => void
  /** Цвет акцента */
  accentColor?: string
}

/**
 * Карточка вопроса с вариантами ответов
 */
export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  accentColor = '#5D8C3E',
}: QuestionCardProps) {
  const { t } = useLanguage()

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3 }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Вопрос */}
      <motion.div
        className="text-center mb-8"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        {/* Номер вопроса */}
        <span 
          className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-4"
          style={{ 
            backgroundColor: `${accentColor}33`,
            color: 'white',
          }}
        >
          {t.QUESTION_WORD} {questionNumber} {t.QUESTION_OF} {totalQuestions}
        </span>

        {/* Эмодзи вопроса */}
        <motion.div
          className="text-5xl sm:text-6xl mb-4"
          animate={{ 
            scale: [1, 1.1, 1],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        >
          {question.emoji}
        </motion.div>

        {/* Текст вопроса */}
        <h2 className="font-display font-bold text-xl sm:text-2xl md:text-3xl text-white text-shadow leading-relaxed px-4">
          {question.text}
        </h2>
      </motion.div>

      {/* Варианты ответов */}
      <div className="space-y-3 px-4">
        {question.answers.map((answer, index) => (
          <AnswerOption
            key={answer.id}
            answer={answer}
            index={index}
            onClick={() => onAnswer(answer.id)}
            accentColor={accentColor}
          />
        ))}
      </div>
    </motion.div>
  )
}

