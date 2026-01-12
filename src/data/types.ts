// Типы данных для квиз-приложения

/** Вариант ответа на вопрос */
export interface Answer {
  id: string;
  text: string;
  emoji: string;
  /** Очки за ответ: characterId -> количество очков */
  points: Record<string, number>;
}

/** Вопрос квиза */
export interface Question {
  id: string;
  text: string;
  emoji: string;
  answers: Answer[];
  /** Опциональный градиент фона для вопроса */
  backgroundGradient?: string;
}

/** Персонаж-результат */
export interface Character {
  id: string;
  name: string;
  description: string;
  traits: string[];
  emoji: string;
  /** URL или эмодзи для изображения */
  image: string;
  /** Основной цвет персонажа (hex) */
  color: string;
  /** Цитата персонажа */
  quote: string;
}

/** Квиз */
export interface Quiz {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  /** URL обложки или эмодзи */
  coverImage: string;
  backgroundColor: string;
  accentColor: string;
  questions: Question[];
  characters: Character[];
  shareHashtag: string;
}

/** Результат прохождения квиза */
export interface QuizResult {
  character: Character;
  quiz: Quiz;
  /** Процент совпадения (0-100) */
  percentage: number;
  timestamp: Date;
}

/** Состояние прохождения квиза */
export interface QuizState {
  quizId: string | null;
  currentQuestion: number;
  answers: Record<string, string>; // questionId -> answerId
  isComplete: boolean;
  result: QuizResult | null;
}

/** Константы приложения */
export const APP_CONSTANTS = {
  APP_NAME: 'Квиз-генератор',
  APP_SUBTITLE: 'Узнай кто ты!',
  SHARE_TEXT: 'Я прошёл тест и узнал кто я! Пройди и ты!',
  RESULTS_STORAGE_KEY: 'quiz-results',
  MAX_STORED_RESULTS: 10,
} as const;

/** Текстовые константы для локализации */
export const TEXTS = {
  // Главная страница
  HOME_TITLE: 'Узнай кто ты! 🎯',
  HOME_SUBTITLE: 'Выбери тест и узнай своего персонажа',
  QUESTIONS_COUNT: 'вопросов',
  MINUTES: 'минут',
  
  // Страница квиза
  QUESTION_OF: 'из',
  BACK_BUTTON: 'Назад',
  
  // Страница результата
  CALCULATING: 'Подсчитываем результат...',
  YOUR_CHARACTER: 'Твой персонаж:',
  MATCH_PERCENT: 'совпадение',
  TRAITS_TITLE: 'Твои черты:',
  
  // Кнопки
  START_QUIZ: 'Начать тест',
  RETRY_QUIZ: 'Пройти снова',
  OTHER_QUIZ: 'Другой тест',
  SHARE: 'Поделиться',
  DOWNLOAD_IMAGE: 'Скачать картинку',
  
  // Футер
  MADE_WITH_LOVE: 'Сделано с ❤️ для детей',
} as const;

