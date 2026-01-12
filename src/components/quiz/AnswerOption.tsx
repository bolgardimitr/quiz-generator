import { motion } from 'framer-motion'
import { Answer } from '../../data/types'

interface AnswerOptionProps {
  answer: Answer
  index: number
  onClick: () => void
  accentColor?: string
}

/**
 * Вариант ответа на вопрос
 */
export default function AnswerOption({
  answer,
  index,
  onClick,
  accentColor = '#5D8C3E',
}: AnswerOptionProps) {
  return (
    <motion.button
      className="w-full text-left p-4 sm:p-5 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 
                 hover:bg-white/20 hover:border-white/40 transition-all duration-200 group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 + index * 0.1 }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: `0 0 30px ${accentColor}40`,
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      <div className="flex items-center gap-4">
        {/* Эмодзи */}
        <motion.span 
          className="text-3xl sm:text-4xl flex-shrink-0"
          whileHover={{ scale: 1.2, rotate: 10 }}
        >
          {answer.emoji}
        </motion.span>

        {/* Текст ответа */}
        <span className="text-white font-medium text-base sm:text-lg leading-snug">
          {answer.text}
        </span>

        {/* Стрелка */}
        <motion.span
          className="ml-auto text-white/50 group-hover:text-white transition-colors"
          initial={{ x: 0 }}
          whileHover={{ x: 5 }}
        >
          →
        </motion.span>
      </div>
    </motion.button>
  )
}

