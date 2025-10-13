import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Heart, Bookmark, Sparkles, Wind, Search, Clock } from 'lucide-react'
import { BackgroundOrbs } from './BackgroundOrbs'
import { GlassCard } from './GlassCard'
import { GradientButton } from './GradientButton'
import { Logo } from './Logo'

interface Tab {
  id: number
  title: string
  url: string
  favIconUrl?: string
}

export function PopupApp() {
  const [currentTab, setCurrentTab] = useState<Tab | null>(null)
  const [tabs, setTabs] = useState<Tab[]>([])
  const [currentTabIndex, setCurrentTabIndex] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    // Get all tabs
    chrome.tabs.query({}, (tabs) => {
      const formattedTabs = tabs.map(tab => ({
        id: tab.id!,
        title: tab.title || 'Untitled',
        url: tab.url || '',
        favIconUrl: tab.favIconUrl
      }))
      setTabs(formattedTabs)
      setCurrentTab(formattedTabs[0] || null)
    })
  }, [])

  const handleAction = async (action: 'keep' | 'savor' | 'release') => {
    if (!currentTab || isProcessing) return

    setIsProcessing(true)

    try {
      switch (action) {
        case 'keep':
          // Just move to next tab
          break
        case 'savor':
          // Save to storage
          await chrome.runtime.sendMessage({
            action: 'saveTab',
            tab: currentTab
          })
          break
        case 'release':
          // Close tab
          await chrome.runtime.sendMessage({
            action: 'closeTab',
            tabId: currentTab.id
          })
          break
      }

      // Move to next tab
      const nextIndex = currentTabIndex + 1
      if (nextIndex < tabs.length) {
        setCurrentTabIndex(nextIndex)
        setCurrentTab(tabs[nextIndex])
      } else {
        // All tabs processed
        setCurrentTab(null)
      }
    } catch (error) {
      console.error('Error processing tab:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleTakeABreath = () => {
    // Close popup for now
    window.close()
  }

  if (!currentTab) {
    return (
      <div className="w-full h-full bg-[#F6F3E7] relative overflow-hidden">
        <BackgroundOrbs />
        <div className="flex flex-col items-center justify-center h-full p-8 relative z-10">
          <Logo size={60} />
          <GlassCard className="text-center mt-6">
            <h2 className="mb-4">All done!</h2>
            <p className="mb-4">You've reviewed all your tabs. Great job!</p>
            <GradientButton onClick={() => window.close()}>
              Close
            </GradientButton>
          </GlassCard>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full h-full bg-[#F6F3E7] relative overflow-hidden">
      <BackgroundOrbs />
      
      <div className="p-6 relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Logo size={40} />
            <span className="font-semibold">Savor</span>
          </div>
          <div className="glass-card px-3 py-1">
            <span className="text-sm">{tabs.length} tabs open</span>
          </div>
        </div>

        {/* Current tab card */}
        <GlassCard className="flex-1 mb-6">
          <div className="flex items-start gap-3 mb-4">
            {currentTab.favIconUrl ? (
              <img 
                src={currentTab.favIconUrl} 
                alt="" 
                className="w-8 h-8 rounded flex-shrink-0"
              />
            ) : (
              <div className="w-8 h-8 bg-gray-200 rounded flex-shrink-0"></div>
            )}
            <div className="flex-1 min-w-0">
              <h3 className="font-medium mb-1 truncate">{currentTab.title}</h3>
              <p className="text-sm opacity-60 truncate">{currentTab.url}</p>
            </div>
          </div>

          {/* AI insight placeholder */}
          <div className="mb-6 p-3 glass rounded-2xl">
            <div className="flex items-center gap-2 text-sm opacity-80">
              <span>💭</span>
              <span>What would you like to do with this tab?</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <button
              onClick={() => handleAction('keep')}
              disabled={isProcessing}
              className="flex flex-col items-center gap-2 p-3 bg-[#CFE2B2]/20 text-[#CFE2B2] rounded-2xl border border-[#CFE2B2]/40 hover:bg-[#CFE2B2]/30 transition-colors disabled:opacity-50"
            >
              <Heart className="w-5 h-5" />
              <span className="text-xs">Keep</span>
            </button>
            <button
              onClick={() => handleAction('savor')}
              disabled={isProcessing}
              className="flex flex-col items-center gap-2 p-3 bg-[#A4D0E6]/20 text-[#A4D0E6] rounded-2xl border border-[#A4D0E6]/40 hover:bg-[#A4D0E6]/30 transition-colors disabled:opacity-50"
            >
              <Bookmark className="w-5 h-5" />
              <span className="text-xs">Savor</span>
            </button>
            <button
              onClick={() => handleAction('release')}
              disabled={isProcessing}
              className="flex flex-col items-center gap-2 p-3 bg-[#F9E871]/20 text-[#F9E871] rounded-2xl border border-[#F9E871]/40 hover:bg-[#F9E871]/30 transition-colors disabled:opacity-50"
            >
              <Sparkles className="w-5 h-5" />
              <span className="text-xs">Release</span>
            </button>
          </div>

          {/* Take a breath button */}
          <button
            onClick={handleTakeABreath}
            className="flex items-center justify-center gap-2 w-full p-3 glass rounded-2xl text-sm opacity-80 hover:opacity-100 transition-opacity"
          >
            <Wind className="w-4 h-4" />
            Take a breath
          </button>
        </GlassCard>

        {/* Progress and footer */}
        <div className="space-y-4">
          <div className="text-center">
            <span className="text-sm opacity-60">
              Progress: {currentTabIndex + 1} / {tabs.length}
            </span>
          </div>
          
          <button className="flex items-center justify-center gap-2 w-full p-3 glass rounded-2xl text-sm opacity-60 hover:opacity-80 transition-opacity">
            <Search className="w-4 h-4" />
            View Library
          </button>
        </div>
      </div>
    </div>
  )
}
