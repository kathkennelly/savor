import { motion } from 'motion/react'

interface ProgressDotsProps {
  current: number
  total: number
}

export function ProgressDots({ current, total }: ProgressDotsProps) {
  return (
    <div className="flex items-center justify-center gap-3">
      {Array.from({ length: total }, (_, index) => (
        <motion.div
          key={index}
          className={`rounded-full transition-all duration-300 ${
            index === current
              ? 'w-3 h-3 bg-gradient-to-r from-[#A4D0E6] to-[#F9E871]'
              : 'w-2 h-2 bg-white/40 border border-white/60'
          }`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: index * 0.1 }}
        />
      ))}
    </div>
  )
}
