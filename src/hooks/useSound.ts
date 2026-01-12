import { useCallback, useState } from 'react'

/**
 * Хук для управления звуками (опционально)
 * В базовой версии не используется, но можно добавить позже
 */
export function useSound() {
  const [isMuted, setIsMuted] = useState(false)

  const playClick = useCallback(() => {
    if (isMuted) return
    // Можно добавить звук клика
  }, [isMuted])

  const playSuccess = useCallback(() => {
    if (isMuted) return
    // Можно добавить звук успеха
  }, [isMuted])

  const toggleMute = useCallback(() => {
    setIsMuted(prev => !prev)
  }, [])

  return {
    isMuted,
    playClick,
    playSuccess,
    toggleMute,
  }
}

