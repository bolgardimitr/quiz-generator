import { motion, HTMLMotionProps } from 'framer-motion'
import { ReactNode } from 'react'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  /** Цвет темы (для кастомизации под квиз) */
  themeColor?: string
  /** Полная ширина */
  fullWidth?: boolean
  /** Иконка слева */
  leftIcon?: ReactNode
  /** Иконка справа */
  rightIcon?: ReactNode
}

/** Стили для размеров */
const sizeStyles = {
  sm: 'px-4 py-2 text-sm min-h-[36px]',
  md: 'px-6 py-3 text-base min-h-[48px]',
  lg: 'px-8 py-4 text-lg min-h-[56px]',
}

/** Стили для вариантов */
const variantStyles = {
  primary: `
    bg-white text-gray-800
    hover:bg-opacity-90
    shadow-lg hover:shadow-xl
  `,
  secondary: `
    bg-white/20 text-white
    border-2 border-white/40
    hover:bg-white/30
    backdrop-blur-sm
  `,
  ghost: `
    bg-transparent text-white
    hover:bg-white/10
  `,
}

/**
 * Универсальная кнопка с анимациями
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  themeColor,
  fullWidth = false,
  leftIcon,
  rightIcon,
  disabled,
  className = '',
  ...props
}: ButtonProps) {
  // Кастомные стили для темы
  const customStyles = themeColor && variant === 'primary'
    ? { backgroundColor: themeColor, color: 'white' }
    : {}

  return (
    <motion.button
      className={`
        font-display font-semibold rounded-2xl
        transition-all duration-200 no-select
        flex items-center justify-center gap-2
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        ${fullWidth ? 'w-full' : ''}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      style={customStyles}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      {...props}
    >
      {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
      {children}
      {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
    </motion.button>
  )
}

