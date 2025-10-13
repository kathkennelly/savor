import { motion } from 'motion/react'
import { Heart, Bookmark, Sparkles, Wind } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { GradientButton } from './GradientButton'
import { ProgressDots } from './ProgressDots'

interface Screen4Props {
  onNext: () => void
}

export function Screen4({ onNext }: Screen4Props) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 relative z-10">
      {/* Main content */}
      <motion.div
        className="w-full max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <GlassCard className="text-center mb-8">
          <h1 className="mb-4">Gentle guidance, not judgment.</h1>
          <p className="mb-4">
            AI understands context and suggests what to do, but you're always in control. 
            Closing a tab becomes relief, not loss.
          </p>
        </GlassCard>

        {/* Mock tab card */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GlassCard>
            <div className="flex items-start gap-4 mb-4">
              <div className="w-8 h-8 bg-gray-200 rounded flex-shrink-0"></div>
              <div className="flex-1">
                <h3 className="mb-1">Article from yesterday</h3>
                <p className="text-sm opacity-60 mb-3">10 tips for better focus...</p>
                <div className="flex items-center gap-2 text-sm opacity-80">
                  <span>💭</span>
                  <span>You haven't visited this in 24 hours. Maybe save it for later?</span>
                </div>
              </div>
            </div>
            
            {/* Action buttons */}
            <div className="flex gap-3 mb-4">
              <button className="flex items-center gap-2 px-4 py-2 bg-[#CFE2B2]/20 text-[#CFE2B2] rounded-full border border-[#CFE2B2]/40">
                <Heart className="w-4 h-4" />
                Keep
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#A4D0E6]/20 text-[#A4D0E6] rounded-full border border-[#A4D0E6]/40">
                <Bookmark className="w-4 h-4" />
                Savor
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#F9E871]/20 text-[#F9E871] rounded-full border border-[#F9E871]/40">
                <Sparkles className="w-4 h-4" />
                Release
              </button>
            </div>

            {/* Take a breath button */}
            <button className="flex items-center gap-2 px-4 py-2 glass rounded-full text-sm opacity-80">
              <Wind className="w-4 h-4" />
              Take a breath
            </button>
          </GlassCard>
        </motion.div>

        {/* Feature callout */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="px-4 py-2 glass rounded-full inline-block">
            <span className="text-sm">✨ 24-hour undo safety net. Nothing's permanent.</span>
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
            One more thing...
          </GradientButton>
        </motion.div>

        {/* Progress dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <ProgressDots current={3} total={5} />
        </motion.div>
      </motion.div>
    </div>
  )
}
