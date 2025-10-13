import { motion } from 'motion/react'
import { Heart } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { GradientButton } from './GradientButton'
import { ProgressDots } from './ProgressDots'

interface Screen2Props {
  onNext: () => void
}

export function Screen2({ onNext }: Screen2Props) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 relative z-10">
      {/* Heart icon */}
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="w-24 h-24 glass-card rounded-full flex items-center justify-center">
          <Heart className="w-12 h-12 text-[#CFE2B2]" />
        </div>
      </motion.div>

      {/* Main content */}
      <motion.div
        className="w-full max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <GlassCard className="text-center mb-8">
          <h1 className="mb-6">For minds that think in branches, not lines.</h1>
          <p className="mb-4">
            Each tab is a thought you couldn't let go. A possibility. A 'what if.' 
            Keeping them all open isn't disorganized. It's how your beautiful ADHD brain works.
          </p>
        </GlassCard>

        {/* Badge */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="px-4 py-2 glass rounded-full">
            <span className="text-sm">💛 Built by someone who gets it</span>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <GradientButton onClick={onNext}>
            Okay, so how does this help?
          </GradientButton>
        </motion.div>

        {/* Progress dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <ProgressDots current={1} total={5} />
        </motion.div>
      </motion.div>
    </div>
  )
}
