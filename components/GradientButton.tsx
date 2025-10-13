import { ReactNode } from 'react'
import { motion } from 'motion/react'

interface GradientButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  className?: string
  disabled?: boolean
}

export function GradientButton({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '',
  disabled = false 
}: GradientButtonProps) {
  const baseClasses = "px-8 py-4 rounded-full transition-all duration-200 font-medium"
  
  const primaryClasses = "bg-gradient-to-r from-[#A4D0E6] to-[#F9E871] text-[#1A1A1A] shadow-lg hover:scale-105"
  const secondaryClasses = "bg-transparent border-2 border-white/60 text-[#1A1A1A] hover:bg-white/20"
  
  const buttonClasses = variant === 'primary' ? primaryClasses : secondaryClasses
  const allClasses = `${baseClasses} ${buttonClasses} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`
  
  return (
    <motion.button
      className={allClasses}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.button>
  )
}
