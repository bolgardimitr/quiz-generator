import html2canvas from 'html2canvas'

/**
 * Генерирует картинку из HTML элемента
 */
export async function generateShareImage(
  element: HTMLElement
): Promise<Blob | null> {
  try {
    const canvas = await html2canvas(element, {
      scale: 2, // Для лучшего качества
      useCORS: true,
      backgroundColor: null, // Прозрачный фон, чтобы градиент был виден
      logging: false,
      allowTaint: false,
    })

    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        resolve(blob)
      }, 'image/png', 1.0)
    })
  } catch (error) {
    console.error('Error generating share image:', error)
    return null
  }
}

/**
 * Скачивает картинку
 */
export function downloadImage(blob: Blob, filename: string = 'quiz-result.png'): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Шерит картинку через Web Share API (если поддерживается)
 */
export async function shareImage(
  blob: Blob,
  title: string,
  text: string
): Promise<boolean> {
  // Проверяем поддержку Web Share API
  if (!navigator.share || !navigator.canShare) {
    return false
  }

  const file = new File([blob], 'quiz-result.png', { type: 'image/png' })
  
  const shareData = {
    title,
    text,
    files: [file],
  }

  // Проверяем, можно ли шерить файлы
  if (!navigator.canShare(shareData)) {
    return false
  }

  try {
    await navigator.share(shareData)
    return true
  } catch {
    return false
  }
}

/**
 * Генерирует и скачивает картинку результата
 */
export async function generateAndDownload(
  element: HTMLElement,
  filename: string = 'my-quiz-result.png'
): Promise<boolean> {
  const blob = await generateShareImage(element)
  
  if (blob) {
    downloadImage(blob, filename)
    return true
  }
  
  return false
}

/**
 * Генерирует и шерит картинку результата
 */
export async function generateAndShare(
  element: HTMLElement,
  title: string,
  text: string
): Promise<boolean> {
  const blob = await generateShareImage(element)
  
  if (!blob) {
    return false
  }

  const shared = await shareImage(blob, title, text)
  
  // Если шеринг не удался, скачиваем
  if (!shared) {
    downloadImage(blob, 'quiz-result.png')
  }
  
  return shared
}

