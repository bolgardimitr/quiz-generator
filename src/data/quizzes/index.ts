import { Quiz } from '../types'
import { minecraftQuiz } from './minecraft'
import { robloxQuiz } from './roblox'
import { disneyQuiz } from './disney'
import { hogwartsQuiz } from './hogwarts'

/**
 * Все квизы приложения
 */
export const quizzes: Quiz[] = [
  minecraftQuiz,
  robloxQuiz,
  disneyQuiz,
  hogwartsQuiz,
]

/**
 * Получить квиз по ID
 */
export function getQuizById(id: string): Quiz | undefined {
  return quizzes.find(quiz => quiz.id === id)
}

/**
 * Экспорт отдельных квизов
 */
export { minecraftQuiz, robloxQuiz, disneyQuiz, hogwartsQuiz }

