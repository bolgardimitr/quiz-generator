import { Quiz, Character, QuizResult, Answer } from '../data/types'

/**
 * Подсчитывает очки для каждого персонажа
 */
export function calculateScores(
  quiz: Quiz,
  answers: Record<string, string>
): Record<string, number> {
  const scores: Record<string, number> = {}
  
  // Инициализируем очки для всех персонажей
  quiz.characters.forEach(character => {
    scores[character.id] = 0
  })

  // Подсчитываем очки по ответам
  Object.entries(answers).forEach(([questionId, answerId]) => {
    const question = quiz.questions.find(q => q.id === questionId)
    if (!question) return

    const answer = question.answers.find((a: Answer) => a.id === answerId)
    if (!answer) return

    // Добавляем очки от ответа
    Object.entries(answer.points).forEach(([characterId, points]) => {
      if (scores[characterId] !== undefined) {
        scores[characterId] += points
      }
    })
  })

  return scores
}

/**
 * Определяет победителя на основе очков
 */
export function getWinner(
  scores: Record<string, number>,
  characters: Character[]
): Character {
  let maxScore = -1
  let winners: Character[] = []

  characters.forEach(character => {
    const score = scores[character.id] || 0
    
    if (score > maxScore) {
      maxScore = score
      winners = [character]
    } else if (score === maxScore) {
      winners.push(character)
    }
  })

  // При ничьей выбираем случайного из топ
  const randomIndex = Math.floor(Math.random() * winners.length)
  return winners[randomIndex]
}

/**
 * Рассчитывает процент совпадения
 */
export function calculatePercentage(
  characterId: string,
  scores: Record<string, number>,
  quiz: Quiz
): number {
  const characterScore = scores[characterId] || 0
  
  // Максимально возможный счёт (если бы все ответы давали максимум очков этому персонажу)
  const maxPossibleScore = quiz.questions.length * 3 // Примерно 3 очка за вопрос максимум
  
  // Процент от максимального
  const percentage = Math.round((characterScore / maxPossibleScore) * 100)
  
  // Ограничиваем диапазон 60-100% для лучшего UX
  return Math.max(60, Math.min(100, percentage + 40))
}

/**
 * Полный расчёт результата квиза
 */
export function calculateResult(
  quiz: Quiz,
  answers: Record<string, string>
): QuizResult {
  const scores = calculateScores(quiz, answers)
  const winner = getWinner(scores, quiz.characters)
  const percentage = calculatePercentage(winner.id, scores, quiz)

  return {
    character: winner,
    quiz,
    percentage,
    timestamp: new Date(),
  }
}

/**
 * Сохраняет результат в localStorage
 */
export function saveResult(result: QuizResult): void {
  try {
    const stored = localStorage.getItem('quiz-results')
    const results: QuizResult[] = stored ? JSON.parse(stored) : []
    
    // Добавляем новый результат в начало
    results.unshift({
      ...result,
      timestamp: new Date(result.timestamp),
    })
    
    // Храним максимум 10 последних результатов
    const trimmed = results.slice(0, 10)
    
    localStorage.setItem('quiz-results', JSON.stringify(trimmed))
  } catch {
    // Игнорируем ошибки localStorage
  }
}

/**
 * Получает историю результатов
 */
export function getResultsHistory(): QuizResult[] {
  try {
    const stored = localStorage.getItem('quiz-results')
    if (!stored) return []
    
    return JSON.parse(stored).map((r: QuizResult) => ({
      ...r,
      timestamp: new Date(r.timestamp),
    }))
  } catch {
    return []
  }
}

