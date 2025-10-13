import { motion } from 'motion/react'
import { GlassCard } from './GlassCard'
import { GradientButton } from './GradientButton'
import { Logo } from './Logo'

interface Screen1Props {
  onNext: () => void
}

export function Screen1({ onNext }: Screen1Props) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 relative z-10">
      {/* Logo */}
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Logo size={100} />
      </motion.div>

      {/* Main content */}
      <motion.div
        className="w-full max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <GlassCard className="text-center mb-8">
          <h1 className="mb-6">Hey, we noticed something.</h1>
          <p className="mb-4">
            You have 23 tabs open right now. And that's completely okay.
          </p>
          <p className="text-lg opacity-80">
            Your brain is making connections, exploring ideas, keeping possibilities alive. 
            That's not chaos. That's how you think.
          </p>
        </GlassCard>

        {/* Animated tab visualization */}
        <motion.div
          className="flex justify-center gap-2 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {Array.from({ length: 8 }, (_, i) => (
            <motion.div
              key={i}
              className="w-4 h-16 glass rounded-lg"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ 
                duration: 0.4, 
                delay: 0.6 + i * 0.1,
                ease: "easeOut"
              }}
            />
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <GradientButton onClick={onNext}>
            Tell me more
          </GradientButton>
        </motion.div>
      </motion.div>
    </div>
  )
}
