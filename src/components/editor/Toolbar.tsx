'use client'

import { useState } from 'react'
import * as fabric from 'fabric'
import { MessageCircle, Type, Download, Plus, Settings, Copy, Trash2 } from 'lucide-react'
import BubblePanel from './BubblePanel'
import TextPanel from './TextPanel'

interface ToolbarProps {
  canvas: fabric.Canvas | null
  imageLoaded: boolean
  onClearCanvas: () => void
}

type TabType = 'bubble' | 'text' | 'export'

export default function Toolbar({ canvas, imageLoaded, onClearCanvas }: ToolbarProps) {
  const [activeTab, setActiveTab] = useState<TabType>('bubble')

  const tabs = [
    { id: 'bubble' as TabType, label: 'Bubble Styles', icon: MessageCircle },
    { id: 'text' as TabType, label: 'Text Settings', icon: Type },
    { id: 'export' as TabType, label: 'Export Options', icon: Download },
  ]

  return (
    <div className="card-primary p-0 overflow-hidden h-full flex flex-col">
      {/* Tab Headers */}
      <div className="border-b border-gray-700">
        <div className="flex flex-col">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`option-tab flex items-center space-x-3 text-left border-b last:border-b-0 ${
                activeTab === tab.id ? 'active' : ''
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'bubble' && (
          <BubblePanel canvas={canvas} disabled={!imageLoaded} />
        )}
        {activeTab === 'text' && (
          <TextPanel canvas={canvas} disabled={!imageLoaded} />
        )}
        {activeTab === 'export' && (
          <ExportPanel
            canvas={canvas}
            imageLoaded={imageLoaded}
            onClearCanvas={onClearCanvas}
          />
        )}
      </div>
    </div>
  )
}



function ExportPanel({ canvas, imageLoaded, onClearCanvas }: {
  canvas: fabric.Canvas | null
  imageLoaded: boolean
  onClearCanvas: () => void
}) {
  return (
    <div className="p-4 space-y-6">
      {/* Export Format */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold gradient-text">Format</h4>
        <div className="space-y-2">
          {[
            { id: 'png', label: 'PNG (Recommended)', desc: 'Best quality, supports transparency' },
          ].map((format) => (
            <label key={format.id} className="card-interactive p-3 cursor-pointer">
              <input
                type="radio"
                name="format"
                defaultChecked={format.id === 'png'}
                className="sr-only"
              />
              <div>
                <div className="font-medium text-sm text-primary">{format.label}</div>
                <div className="text-xs text-gray-text">{format.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Quality Settings */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold gradient-text">Quality</h4>
        <div className="space-y-2">
          {[
            { id: 'high', label: 'High (2x)', desc: 'Best for print' },
            { id: 'medium', label: 'Medium (1.5x)', desc: 'Good for web' },
            { id: 'low', label: 'Low (1x)', desc: 'Smallest file size' }
          ].map((quality) => (
            <label key={quality.id} className="flex items-center space-x-3 cursor-pointer group">
              <input
                type="radio"
                name="quality"
                defaultChecked={quality.id === 'high'}
                className="w-4 h-4 text-primary bg-gray-700 border-gray-600 focus:ring-primary"
              />
              <div className="flex-1">
                <div className="text-sm text-gray-text group-hover:text-primary transition-colors">
                  {quality.label}
                </div>
                <div className="text-xs text-gray-text">{quality.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Export Actions */}
      <div className="space-y-3 pt-4 border-t border-gray-700">
        <button
          disabled={!imageLoaded}
          className={`
            btn-primary w-full justify-center
            ${!imageLoaded ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          <Download className="w-4 h-4" />
          Generate Image
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            disabled={!imageLoaded}
            className={`
              btn-secondary justify-center text-sm
              ${!imageLoaded ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <Copy className="w-4 h-4" />
            Copy
          </button>
          <button
            disabled={!imageLoaded}
            className={`
              btn-secondary justify-center text-sm
              ${!imageLoaded ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <Download className="w-4 h-4" />
            Download
          </button>
        </div>

        <button
          onClick={onClearCanvas}
          className="w-full px-4 py-2 border border-red-500/30 hover:border-red-500/50 text-red-400 hover:text-red-300 rounded-lg font-medium transition-all duration-200 text-sm bg-red-500/10 hover:bg-red-500/20"
        >
          <Trash2 className="w-4 h-4 inline mr-2" />
          Start New
        </button>
      </div>
    </div>
  )
}