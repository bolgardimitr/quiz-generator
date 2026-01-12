import { forwardRef } from 'react'
import { QuizResult } from '../../data/types'

interface ShareCardProps {
  result: QuizResult
  /** Формат: 'story' (1080x1920) или 'post' (1080x1080) */
  format?: 'story' | 'post'
}

/**
 * Карточка для шеринга в соцсетях
 * Используется для генерации изображения через html2canvas
 */
const ShareCard = forwardRef<HTMLDivElement, ShareCardProps>(
  ({ result, format = 'story' }, ref) => {
    const { character, quiz } = result
    const isStory = format === 'story'

    return (
      <div
        ref={ref}
        data-share-card
        className="relative overflow-hidden"
        style={{
          width: 540,
          height: isStory ? 960 : 540,
          background: `linear-gradient(135deg, ${quiz.backgroundColor}, ${quiz.accentColor})`,
          fontFamily: "'Fredoka', sans-serif",
          WebkitFontSmoothing: 'antialiased',
          MozOsxFontSmoothing: 'grayscale',
        }}
      >
        {/* Декоративные элементы */}
        <div 
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full"
          style={{ backgroundColor: `${character.color}30` }}
        />
        <div 
          className="absolute -bottom-20 -left-20 w-48 h-48 rounded-full"
          style={{ backgroundColor: `${character.color}30` }}
        />

        {/* Контент */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center p-8 text-center">
          {/* Заголовок */}
          <div className="mb-6">
            <span className="text-white/80 text-lg">Я прошёл тест</span>
            <h3 className="text-white text-2xl font-bold">"{quiz.title}"</h3>
          </div>

          {/* Персонаж */}
          <div 
            className="w-40 h-40 rounded-full flex items-center justify-center text-8xl mb-6 shadow-2xl"
            style={{ 
              background: `linear-gradient(135deg, ${character.color}, ${quiz.accentColor})`,
            }}
          >
            {character.emoji}
          </div>

          {/* Результат */}
          <div className="mb-6">
            <p className="text-white/80 text-lg mb-2">Я —</p>
            <h2 
              className="text-white text-4xl font-bold mb-4"
              style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}
            >
              {character.name}!
            </h2>
          </div>

          {/* Черты */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {character.traits.slice(0, 3).map((trait) => (
              <span
                key={trait}
                className="px-4 py-2 bg-white/20 rounded-full text-white text-sm font-medium"
              >
                {trait}
              </span>
            ))}
          </div>

          {/* Призыв к действию */}
          <div className="mt-auto">
            <p className="text-white/70 text-sm mb-2">Пройди тест и ты!</p>
            <div className="text-white text-lg font-bold">
              🎯 quiz-generator.app
            </div>
          </div>
        </div>

        {/* Водяной знак */}
        <div className="absolute bottom-4 right-4 text-white/40 text-xs">
          Квиз-генератор
        </div>
      </div>
    )
  }
)

ShareCard.displayName = 'ShareCard'

export default ShareCard

