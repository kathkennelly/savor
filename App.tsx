import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { BackgroundOrbs } from './components/BackgroundOrbs'
import { Screen1 } from './components/Screen1'
import { Screen2 } from './components/Screen2'
import { Screen3 } from './components/Screen3'
import { Screen4 } from './components/Screen4'
import { Screen5 } from './components/Screen5'

function App() {
  const [currentScreen, setCurrentScreen] = useState(0)

  const screens = [
    { component: Screen1, props: { onNext: () => setCurrentScreen(1) } },
    { component: Screen2, props: { onNext: () => setCurrentScreen(2) } },
    { component: Screen3, props: { onNext: () => setCurrentScreen(3) } },
    { component: Screen4, props: { onNext: () => setCurrentScreen(4) } },
    { component: Screen5, props: { onFinish: () => {
      // Close the onboarding window
      window.close()
    }} }
  ]

  const CurrentScreen = screens[currentScreen].component
  const screenProps = screens[currentScreen].props

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#F6F3E7]">
      {/* Background orbs */}
      <BackgroundOrbs />
      
      {/* Fixed branding */}
      <div className="fixed top-8 left-8 z-20">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="glass-card px-4 py-2"
        >
          <span className="font-semibold text-[#1A1A1A]">Savor</span>
        </motion.div>
      </div>

      {/* Fixed tagline */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-card px-4 py-2"
        >
          <span className="text-sm opacity-80">your mindful tab companion</span>
        </motion.div>
      </div>

      {/* Screen content */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <CurrentScreen {...screenProps} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App
