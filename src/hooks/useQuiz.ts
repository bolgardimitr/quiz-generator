import { useState, useCallback, useMemo } from 'react'
import { Quiz, QuizResult } from '../data/types'
import { calculateResult, saveResult } from '../utils/calculateResult'

interface UseQuizReturn {
  /** Индекс текущего вопроса (0-based) */
  currentQuestion: number
  /** Ответы пользователя: questionId -> answerId */
  answers: Record<string, string>
  /** Прогресс в процентах (0-100) */
  progress: number
  /** Квиз завершён */
  isComplete: boolean
  /** Результат квиза (если завершён) */
  result: QuizResult | null
  /** Отвечает на вопрос и переходит к следующему */
  answerQuestion: (answerId: string) => void
  /** Возвращается к предыдущему вопросу */
  goBack: () => void
  /** Сбрасывает квиз */
  reset: () => void
  /** Можно ли вернуться назад */
  canGoBack: boolean
}

/**
 * Хук для управления прохождением квиза
 */
export function useQuiz(quiz: Quiz | undefined): UseQuizReturn {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [isComplete, setIsComplete] = useState(false)
  const [result, setResult] = useState<QuizResult | null>(null)

  const totalQuestions = quiz?.questions.length ?? 0
  const progress = totalQuestions > 0 ? (currentQuestion / totalQuestions) * 100 : 0
  const canGoBack = currentQuestion > 0 && !isComplete

  /**
   * Отвечает на вопрос
   */
  const answerQuestion = useCallback((answerId: string) => {
    if (!quiz || isComplete) return

    const question = quiz.questions[currentQuestion]
    if (!question) return

    // Сохраняем ответ
    const newAnswers = {
      ...answers,
      [question.id]: answerId,
    }
    setAnswers(newAnswers)

    // Проверяем, последний ли это вопрос
    if (currentQuestion >= totalQuestions - 1) {
      // Квиз завершён
      const quizResult = calculateResult(quiz, newAnswers)
      setResult(quizResult)
      setIsComplete(true)
      saveResult(quizResult)
    } else {
      // Переходим к следующему вопросу
      setCurrentQuestion(prev => prev + 1)
    }
  }, [quiz, currentQuestion, totalQuestions, answers, isComplete])

  /**
   * Возвращается к предыдущему вопросу
   */
  const goBack = useCallback(() => {
    if (!canGoBack) return
    setCurrentQuestion(prev => prev - 1)
  }, [canGoBack])

  /**
   * Сбрасывает квиз
   */
  const reset = useCallback(() => {
    setCurrentQuestion(0)
    setAnswers({})
    setIsComplete(false)
    setResult(null)
  }, [])

  return useMemo(() => ({
    currentQuestion,
    answers,
    progress,
    isComplete,
    result,
    answerQuestion,
    goBack,
    reset,
    canGoBack,
  }), [
    currentQuestion,
    answers,
    progress,
    isComplete,
    result,
    answerQuestion,
    goBack,
    reset,
    canGoBack,
  ])
}

