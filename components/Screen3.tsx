import { motion } from 'motion/react'
import { Heart, Bookmark, Sparkles } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { GradientButton } from './GradientButton'
import { ProgressDots } from './ProgressDots'

interface Screen3Props {
  onNext: () => void
}

export function Screen3({ onNext }: Screen3Props) {
  const actions = [
    {
      icon: Heart,
      title: "Keep",
      body: "Still active, keep it open.",
      color: "text-[#CFE2B2]",
      bgColor: "bg-[#CFE2B2]/20"
    },
    {
      icon: Bookmark,
      title: "Savor",
      body: "Worth saving for later. We'll remember why.",
      color: "text-[#A4D0E6]",
      bgColor: "bg-[#A4D0E6]/20"
    },
    {
      icon: Sparkles,
      title: "Release",
      body: "Let it go. Make space for what matters now.",
      color: "text-[#F9E871]",
      bgColor: "bg-[#F9E871]/20"
    }
  ]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 relative z-10">
      {/* Main content */}
      <motion.div
        className="w-full max-w-4xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <GlassCard className="text-center mb-12">
          <h1 className="mb-4">Three decisions, zero guilt.</h1>
          <p className="text-lg opacity-80">
            When you hit 20+ tabs, Savor appears to help you decide:
          </p>
        </GlassCard>

        {/* Action cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {actions.map((action, index) => {
            const IconComponent = action.icon
            return (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              >
                <GlassCard className="text-center h-full">
                  <div className={`w-16 h-16 ${action.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className={`w-8 h-8 ${action.color}`} />
                  </div>
                  <h3 className="mb-3">{action.title}</h3>
                  <p className="opacity-80">{action.body}</p>
                </GlassCard>
              </motion.div>
            )
          })}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <GradientButton onClick={onNext}>
            Show me what it looks like
          </GradientButton>
        </motion.div>

        {/* Progress dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <ProgressDots current={2} total={5} />
        </motion.div>
      </motion.div>
    </div>
  )
}
