import { useEffect, useState } from 'react'

interface AnimatedBackgroundProps {
  /** Градиент или цвета фона */
  colors?: string[]
  /** Показывать частицы */
  showParticles?: boolean
  /** Количество частиц */
  particleCount?: number
}

interface Particle {
  id: number
  x: number
  delay: number
  duration: number
  size: number
  opacity: number
}

/**
 * Анимированный фон с частицами и градиентом
 */
export default function AnimatedBackground({
  colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c'],
  showParticles = true,
  particleCount = 30,
}: AnimatedBackgroundProps) {
  const [particles, setParticles] = useState<Particle[]>([])

  // Генерация частиц при монтировании
  useEffect(() => {
    if (!showParticles) return

    const newParticles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 10 + Math.random() * 20,
      size: 4 + Math.random() * 8,
      opacity: 0.1 + Math.random() * 0.4,
    }))

    setParticles(newParticles)
  }, [showParticles, particleCount])

  const gradientString = `linear-gradient(-45deg, ${colors.join(', ')})`

  return (
    <div className="fixed inset-0 overflow-hidden -z-10">
      {/* Градиентный фон */}
      <div
        className="absolute inset-0 animate-gradient-shift"
        style={{
          background: gradientString,
          backgroundSize: '400% 400%',
        }}
      />

      {/* Наложение для глубины */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.3) 100%)',
        }}
      />

      {/* Частицы */}
      {showParticles && (
        <div className="absolute inset-0 pointer-events-none">
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute rounded-full bg-white"
              style={{
                left: `${particle.x}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                opacity: particle.opacity,
                animation: `float-particle ${particle.duration}s ${particle.delay}s infinite linear`,
              }}
            />
          ))}
        </div>
      )}

      {/* Блики */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
    </div>
  )
}

