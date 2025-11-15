'use client'

import { useState } from 'react'
import * as fabric from 'fabric'
import { MessageCircle, Type } from 'lucide-react'
import BubblePanel from './BubblePanel'
import TextPanel from './TextPanel'
import { removeAllBubblesKeepText, removeAllTextKeepBubbles } from '@/lib/fabric/cleanup'

interface ToolbarProps {
  canvas: fabric.Canvas | null
  imageLoaded: boolean
  onCreateAnother?: () => void
}

type TabType = 'bubble' | 'text'

export default function Toolbar({ canvas, imageLoaded, onCreateAnother }: ToolbarProps) {
  const [activeTab, setActiveTab] = useState<TabType>('bubble')

  const switchTab = (next: TabType) => {
    if (next === activeTab) return
    // On switching modes, clean up the opposite objects
    if (canvas) {
      try {
        if (next === 'text') {
          removeAllBubblesKeepText(canvas)
        } else if (next === 'bubble') {
          removeAllTextKeepBubbles(canvas)
        }
      } catch { /* ignore */ }
    }
    setActiveTab(next)
  }

  const tabs = [
    { id: 'bubble' as TabType, label: 'Bubble Styles', icon: MessageCircle },
    { id: 'text' as TabType, label: 'Text Settings', icon: Type },
  ]

  return (
    <div className="card-primary overflow-hidden h-full flex flex-col" style={{ padding: '1.5rem' }}>
      {/* Tab Headers */}
      <div className="border-b border-gray-700">
        <div className="flex flex-col">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => switchTab(tab.id)}
              className={`option-tab text-left border-b last:border-b-0 ${
                activeTab === tab.id ? 'active' : ''
              }`}
            >
              <tab.icon className="w-5 h-5 flex-shrink-0" />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'bubble' && (
          <BubblePanel canvas={canvas} disabled={!imageLoaded} imageLoaded={imageLoaded} onCreateAnother={onCreateAnother} />
        )}
        {activeTab === 'text' && (
          <TextPanel canvas={canvas} disabled={!imageLoaded} onCreateAnother={onCreateAnother} />
        )}
      </div>
    </div>
  )
}
