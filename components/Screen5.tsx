import { motion } from 'motion/react'
import { Search, Clock, Tag } from 'lucide-react'
import { GlassCard } from './GlassCard'
import { GradientButton } from './GradientButton'
import { ProgressDots } from './ProgressDots'

interface Screen5Props {
  onFinish: () => void
}

export function Screen5({ onFinish }: Screen5Props) {
  const savedTabs = [
    { title: "ADHD productivity tips", time: "2 hours ago", tag: "productivity" },
    { title: "Mindful breathing techniques", time: "1 day ago", tag: "wellness" },
    { title: "JavaScript best practices", time: "3 days ago", tag: "coding" },
  ]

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
          <h1 className="mb-4">Find peace in your digital chaos.</h1>
          <p className="mb-4">
            Everything you savor lives in your personal library. Searchable, organized, and guilt-free. 
            You'll never lose a tab you care about.
          </p>
        </GlassCard>

        {/* Mock library interface */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GlassCard>
            {/* Search bar */}
            <div className="flex items-center gap-3 mb-6 p-3 glass rounded-full">
              <Search className="w-5 h-5 opacity-60" />
              <input 
                type="text" 
                placeholder="Search your saved tabs..."
                className="flex-1 bg-transparent outline-none placeholder-opacity-60"
              />
            </div>

            {/* Saved tabs list */}
            <div className="space-y-3">
              {savedTabs.map((tab, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3 p-3 glass rounded-2xl"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                >
                  <div className="w-8 h-8 bg-gray-200 rounded flex-shrink-0"></div>
                  <div className="flex-1">
                    <p className="font-medium">{tab.title}</p>
                    <div className="flex items-center gap-4 text-sm opacity-60">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {tab.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        {tab.tag}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Reassurance message */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="px-4 py-2 glass rounded-full inline-block">
            <span className="text-sm">💛 Your worth isn't measured by your tab count. You're amazing either way.</span>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col items-center gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <GradientButton onClick={onFinish}>
            Let's organize my focus
          </GradientButton>
          <button 
            onClick={onFinish}
            className="text-sm opacity-60 hover:opacity-80 transition-opacity"
          >
            I'll set this up later
          </button>
        </motion.div>

        {/* Progress dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <ProgressDots current={4} total={5} />
        </motion.div>
      </motion.div>
    </div>
  )
}
