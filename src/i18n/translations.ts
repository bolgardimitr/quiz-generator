// Переводы для всех поддерживаемых языков

export type Language = 'ru' | 'en' | 'es' | 'pt' | 'fr' | 'de'

export interface Translations {
  // Главная страница
  HOME_TITLE: string
  HOME_SUBTITLE: string
  QUESTIONS_COUNT: string
  MINUTES: string
  
  // Страница квиза
  QUESTION_OF: string
  QUESTION_WORD: string
  BACK_BUTTON: string
  
  // Страница результата
  CALCULATING: string
  YOUR_CHARACTER: string
  MATCH_PERCENT: string
  TRAITS_TITLE: string
  
  // Кнопки
  START_QUIZ: string
  RETRY_QUIZ: string
  OTHER_QUIZ: string
  SHARE: string
  DOWNLOAD_IMAGE: string
  
  // Футер
  MADE_WITH_LOVE: string
  
  // Язык
  SELECT_LANGUAGE: string
  LANGUAGE_CHANGED: string
  
  // Общие
  APP_NAME: string
  APP_SUBTITLE: string
}

export const translations: Record<Language, Translations> = {
  ru: {
    HOME_TITLE: 'Узнай кто ты! 🎯',
    HOME_SUBTITLE: 'Выбери тест и узнай своего персонажа',
    QUESTIONS_COUNT: 'вопросов',
    MINUTES: 'минут',
    QUESTION_OF: 'из',
    QUESTION_WORD: 'Вопрос',
    BACK_BUTTON: 'Назад',
    CALCULATING: 'Подсчитываем результат...',
    YOUR_CHARACTER: 'Твой персонаж:',
    MATCH_PERCENT: 'совпадение',
    TRAITS_TITLE: 'Твои черты:',
    START_QUIZ: 'Начать тест',
    RETRY_QUIZ: 'Пройти снова',
    OTHER_QUIZ: 'Другой тест',
    SHARE: 'Поделиться',
    DOWNLOAD_IMAGE: 'Скачать картинку',
    MADE_WITH_LOVE: 'Сделано с ❤️ для детей',
    SELECT_LANGUAGE: 'Выбрать язык',
    LANGUAGE_CHANGED: 'Язык изменён',
    APP_NAME: 'Квиз-генератор',
    APP_SUBTITLE: 'Узнай кто ты!',
  },
  en: {
    HOME_TITLE: 'Find out who you are! 🎯',
    HOME_SUBTITLE: 'Choose a test and discover your character',
    QUESTIONS_COUNT: 'questions',
    MINUTES: 'minutes',
    QUESTION_OF: 'of',
    QUESTION_WORD: 'Question',
    BACK_BUTTON: 'Back',
    CALCULATING: 'Calculating result...',
    YOUR_CHARACTER: 'Your character:',
    MATCH_PERCENT: 'match',
    TRAITS_TITLE: 'Your traits:',
    START_QUIZ: 'Start quiz',
    RETRY_QUIZ: 'Try again',
    OTHER_QUIZ: 'Other quiz',
    SHARE: 'Share',
    DOWNLOAD_IMAGE: 'Download image',
    MADE_WITH_LOVE: 'Made with ❤️ for kids',
    SELECT_LANGUAGE: 'Select language',
    LANGUAGE_CHANGED: 'Language changed',
    APP_NAME: 'Quiz Generator',
    APP_SUBTITLE: 'Find out who you are!',
  },
  es: {
    HOME_TITLE: '¡Descubre quién eres! 🎯',
    HOME_SUBTITLE: 'Elige un test y descubre tu personaje',
    QUESTIONS_COUNT: 'preguntas',
    MINUTES: 'minutos',
    QUESTION_OF: 'de',
    QUESTION_WORD: 'Pregunta',
    BACK_BUTTON: 'Atrás',
    CALCULATING: 'Calculando resultado...',
    YOUR_CHARACTER: 'Tu personaje:',
    MATCH_PERCENT: 'coincidencia',
    TRAITS_TITLE: 'Tus rasgos:',
    START_QUIZ: 'Comenzar test',
    RETRY_QUIZ: 'Intentar de nuevo',
    OTHER_QUIZ: 'Otro test',
    SHARE: 'Compartir',
    DOWNLOAD_IMAGE: 'Descargar imagen',
    MADE_WITH_LOVE: 'Hecho con ❤️ para niños',
    SELECT_LANGUAGE: 'Seleccionar idioma',
    LANGUAGE_CHANGED: 'Idioma cambiado',
    APP_NAME: 'Generador de Quizzes',
    APP_SUBTITLE: '¡Descubre quién eres!',
  },
  pt: {
    HOME_TITLE: 'Descubra quem você é! 🎯',
    HOME_SUBTITLE: 'Escolha um teste e descubra seu personagem',
    QUESTIONS_COUNT: 'perguntas',
    MINUTES: 'minutos',
    QUESTION_OF: 'de',
    QUESTION_WORD: 'Pergunta',
    BACK_BUTTON: 'Voltar',
    CALCULATING: 'Calculando resultado...',
    YOUR_CHARACTER: 'Seu personagem:',
    MATCH_PERCENT: 'correspondência',
    TRAITS_TITLE: 'Seus traços:',
    START_QUIZ: 'Iniciar teste',
    RETRY_QUIZ: 'Tentar novamente',
    OTHER_QUIZ: 'Outro teste',
    SHARE: 'Compartilhar',
    DOWNLOAD_IMAGE: 'Baixar imagem',
    MADE_WITH_LOVE: 'Feito com ❤️ para crianças',
    SELECT_LANGUAGE: 'Selecionar idioma',
    LANGUAGE_CHANGED: 'Idioma alterado',
    APP_NAME: 'Gerador de Quiz',
    APP_SUBTITLE: 'Descubra quem você é!',
  },
  fr: {
    HOME_TITLE: 'Découvre qui tu es! 🎯',
    HOME_SUBTITLE: 'Choisis un test et découvre ton personnage',
    QUESTIONS_COUNT: 'questions',
    MINUTES: 'minutes',
    QUESTION_OF: 'sur',
    QUESTION_WORD: 'Question',
    BACK_BUTTON: 'Retour',
    CALCULATING: 'Calcul du résultat...',
    YOUR_CHARACTER: 'Ton personnage:',
    MATCH_PERCENT: 'correspondance',
    TRAITS_TITLE: 'Tes traits:',
    START_QUIZ: 'Commencer le test',
    RETRY_QUIZ: 'Réessayer',
    OTHER_QUIZ: 'Autre test',
    SHARE: 'Partager',
    DOWNLOAD_IMAGE: 'Télécharger l\'image',
    MADE_WITH_LOVE: 'Fait avec ❤️ pour les enfants',
    SELECT_LANGUAGE: 'Sélectionner la langue',
    LANGUAGE_CHANGED: 'Langue modifiée',
    APP_NAME: 'Générateur de Quiz',
    APP_SUBTITLE: 'Découvre qui tu es!',
  },
  de: {
    HOME_TITLE: 'Finde heraus, wer du bist! 🎯',
    HOME_SUBTITLE: 'Wähle einen Test und entdecke deinen Charakter',
    QUESTIONS_COUNT: 'Fragen',
    MINUTES: 'Minuten',
    QUESTION_OF: 'von',
    QUESTION_WORD: 'Frage',
    BACK_BUTTON: 'Zurück',
    CALCULATING: 'Ergebnis wird berechnet...',
    YOUR_CHARACTER: 'Dein Charakter:',
    MATCH_PERCENT: 'Übereinstimmung',
    TRAITS_TITLE: 'Deine Eigenschaften:',
    START_QUIZ: 'Test starten',
    RETRY_QUIZ: 'Erneut versuchen',
    OTHER_QUIZ: 'Anderer Test',
    SHARE: 'Teilen',
    DOWNLOAD_IMAGE: 'Bild herunterladen',
    MADE_WITH_LOVE: 'Mit ❤️ für Kinder gemacht',
    SELECT_LANGUAGE: 'Sprache auswählen',
    LANGUAGE_CHANGED: 'Sprache geändert',
    APP_NAME: 'Quiz-Generator',
    APP_SUBTITLE: 'Finde heraus, wer du bist!',
  },
}

// Названия языков на их родном языке
export const languageNames: Record<Language, string> = {
  ru: 'Русский',
  en: 'English',
  es: 'Español',
  pt: 'Português',
  fr: 'Français',
  de: 'Deutsch',
}

// Флаги для языков (эмодзи)
export const languageFlags: Record<Language, string> = {
  ru: '🇷🇺',
  en: '🇺🇸',
  es: '🇪🇸',
  pt: '🇵🇹',
  fr: '🇫🇷',
  de: '🇩🇪',
}

