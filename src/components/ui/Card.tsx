import { motion, HTMLMotionProps } from 'framer-motion'
import { ReactNode } from 'react'

interface CardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode
  /** Вариант стиля */
  variant?: 'glass' | 'solid' | 'outline'
  /** Размер отступов */
  padding?: 'sm' | 'md' | 'lg' | 'none'
  /** Эффект при наведении */
  hoverable?: boolean
  /** Кликабельная карточка */
  clickable?: boolean
}

/** Стили для отступов */
const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

/** Стили для вариантов */
const variantStyles = {
  glass: `
    bg-white/10 backdrop-blur-md
    border border-white/20
    shadow-xl
  `,
  solid: `
    bg-white
    shadow-xl
  `,
  outline: `
    bg-transparent
    border-2 border-white/30
  `,
}

/**
 * Универсальная карточка с glassmorphism эффектом
 */
export default function Card({
  children,
  variant = 'glass',
  padding = 'md',
  hoverable = false,
  clickable = false,
  className = '',
  ...props
}: CardProps) {
  return (
    <motion.div
      className={`
        rounded-3xl
        ${variantStyles[variant]}
        ${paddingStyles[padding]}
        ${clickable ? 'cursor-pointer' : ''}
        ${className}
      `}
      whileHover={hoverable || clickable ? { 
        scale: 1.02,
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
      } : {}}
      whileTap={clickable ? { scale: 0.98 } : {}}
      transition={{ duration: 0.2 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

