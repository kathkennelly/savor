import { motion } from 'motion/react'

export function BackgroundOrbs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Orb 1 - Large teal to yellow */}
      <motion.div
        className="absolute w-96 h-96 rounded-full bg-gradient-to-br from-[#A4D0E6] to-[#F9E871] opacity-30 blur-3xl"
        style={{
          left: '10%',
          top: '20%',
        }}
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Orb 2 - Medium yellow to green */}
      <motion.div
        className="absolute w-80 h-80 rounded-full bg-gradient-to-br from-[#F9E871] to-[#CFE2B2] opacity-25 blur-3xl"
        style={{
          right: '15%',
          top: '60%',
        }}
        animate={{
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Orb 3 - Small teal */}
      <motion.div
        className="absolute w-64 h-64 rounded-full bg-gradient-to-br from-[#A4D0E6] to-[#CFE2B2] opacity-20 blur-2xl"
        style={{
          left: '60%',
          top: '10%',
        }}
        animate={{
          x: [0, 30, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Orb 4 - Tiny accent */}
      <motion.div
        className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-[#F9E871] to-[#A4D0E6] opacity-15 blur-xl"
        style={{
          right: '30%',
          top: '30%',
        }}
        animate={{
          x: [0, -20, 0],
          y: [0, -25, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  )
}
