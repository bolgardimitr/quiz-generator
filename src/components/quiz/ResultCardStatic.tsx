import { QuizResult } from '../../data/types'
import { useLanguage } from '../../i18n/LanguageContext'

interface ResultCardStaticProps {
  result: QuizResult
}

/**
 * Статическая версия ResultCard без анимаций для генерации изображения
 * Используется html2canvas для захвата
 */
export default function ResultCardStatic({
  result,
}: ResultCardStaticProps) {
  const { t } = useLanguage()
  const { character, quiz, percentage } = result

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl p-8 text-center">
        {/* Заголовок */}
        <div>
          <p className="text-white/70 text-sm mb-2">{t.YOUR_CHARACTER}</p>
        </div>

        {/* Персонаж */}
        <div className="mb-6">
          {/* Изображение/эмодзи персонажа */}
          <div 
            className="w-32 h-32 mx-auto rounded-full mb-4 shadow-2xl"
            style={{ 
              background: `linear-gradient(135deg, ${character.color}, ${quiz.accentColor})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: '1',
            }}
          >
            <span 
              style={{ 
                fontSize: '4.5rem',
                lineHeight: '1',
                display: 'block',
                margin: '0',
                padding: '0',
              }}
            >
              {character.emoji}
            </span>
          </div>

          {/* Имя персонажа */}
          <h2 className="font-display font-bold text-3xl text-white text-shadow mb-2">
            {character.name}
          </h2>

          {/* Процент совпадения */}
          <div 
            className="inline-flex items-center justify-center px-4 py-1 rounded-full text-sm font-medium"
            style={{ 
              backgroundColor: `${character.color}40`,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: '1',
            }}
          >
            <span className="text-white" style={{ lineHeight: '1' }}>{percentage}% {t.MATCH_PERCENT}</span>
          </div>
        </div>

        {/* Описание */}
        <p className="text-white/80 text-base leading-relaxed mb-6">
          {character.description}
        </p>

        {/* Черты характера */}
        <div className="mb-6">
          <p className="text-white/50 text-xs uppercase tracking-wide mb-3">
            {t.TRAITS_TITLE}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-2">
            {character.traits.map((trait) => (
              <span
                key={trait}
                className="bg-white/10 rounded-full text-white/90 text-sm"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0.375rem 0.75rem',
                  lineHeight: '1.2',
                  height: 'auto',
                }}
              >
                {trait}
              </span>
            ))}
          </div>
        </div>

        {/* Цитата */}
        <blockquote className="text-white/60 italic text-sm border-l-2 border-white/30 pl-4 mb-8 text-left">
          "{character.quote}"
        </blockquote>
      </div>
    </div>
  )
}

