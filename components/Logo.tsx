import { motion } from 'motion/react'

export function Logo({ size = 80 }: { size?: number }) {
  return (
    <motion.div
      className="relative"
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div
        className="rounded-full glass-card flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <motion.div
          className="w-12 h-12 rounded-full bg-gradient-to-br from-[#A4D0E6] to-[#F9E871]"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
      </div>
    </motion.div>
  )
}
