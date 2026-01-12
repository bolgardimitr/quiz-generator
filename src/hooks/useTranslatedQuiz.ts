import { useMemo } from 'react'
import { Quiz, QuizResult } from '../data/types'
import { Language } from '../i18n/translations'
import { translateQuiz, translateResult } from '../i18n/quizTranslations'

/**
 * Хук для получения переведенного квиза
 */
export function useTranslatedQuiz(quiz: Quiz | undefined, language: Language): Quiz | undefined {
  return useMemo(() => {
    if (!quiz) return undefined
    return translateQuiz(quiz, language)
  }, [quiz, language])
}

/**
 * Хук для получения переведенного результата
 */
export function useTranslatedResult(result: QuizResult | null | undefined, language: Language): QuizResult | null | undefined {
  return useMemo(() => {
    if (!result) return result
    return translateResult(result, language)
  }, [result, language])
}

