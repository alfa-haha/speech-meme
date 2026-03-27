'use client'

import { useMemo, useState } from 'react'
import * as fabric from 'fabric'
import { MessageCircle, Type } from 'lucide-react'
import BubblePanel from './BubblePanel'
import TextPanel from './TextPanel'
import EditorExportActions from './EditorExportActions'
import Tabs from '@/components/ui/Tabs'

interface ToolbarProps {
  canvas: fabric.Canvas | null
  imageLoaded: boolean
  activeTab: 'bubble' | 'text'
  onActiveTabChange: (tab: 'bubble' | 'text') => void
}

export default function Toolbar({ canvas, imageLoaded, activeTab, onActiveTabChange }: ToolbarProps) {
  const [hideBubbles, setHideBubbles] = useState(false)

  const tabs: Array<{ id: string; label: React.ReactNode; content: React.ReactNode }> = useMemo(() => [
    {
      id: 'bubble',
      label: (
        <span className="inline-flex items-center gap-2">
          <MessageCircle className="w-5 h-5" /> Bubble
        </span>
      ),
      content: (
        <div className="pt-2">
          <BubblePanel
            canvas={canvas}
            disabled={!imageLoaded}
            imageLoaded={imageLoaded}
            active={activeTab === 'bubble'}
            hideBubbles={hideBubbles}
          />
        </div>
      )
    },
    {
      id: 'text',
      label: (
        <span className="inline-flex items-center gap-2">
          <Type className="w-5 h-5" /> Caption
        </span>
      ),
      content: (
        <div className="pt-2">
          <TextPanel
            canvas={canvas}
            disabled={!imageLoaded}
            active={activeTab === 'text'}
            hideBubbles={hideBubbles}
            onHideBubblesChange={setHideBubbles}
          />
        </div>
      )
    }
  ], [canvas, imageLoaded, activeTab, hideBubbles])

  return (
    <div className="card-primary overflow-hidden h-full flex flex-col" style={{ padding: '1.5rem' }}>
      <div className="flex-1">
        <Tabs tabs={tabs} activeId={activeTab} onChange={(id) => onActiveTabChange(id as 'bubble' | 'text')} />
      </div>
      <EditorExportActions canvas={canvas} disabled={!imageLoaded} activeTab={activeTab} />
    </div>
  )
}
