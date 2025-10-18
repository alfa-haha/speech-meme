'use client'

import { useState } from 'react'
import * as fabric from 'fabric'
import { MessageCircle, Type, Download, Plus, Settings, Copy, Trash2 } from 'lucide-react'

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

function BubblePanel({ canvas, disabled }: { canvas: fabric.Canvas | null; disabled: boolean }) {
  return (
    <div className="p-4 space-y-6">
      {/* Bubble Style Options */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold gradient-text">Bubble Style</h4>
        <div className="space-y-2">
          {[
            { id: 'classic', name: 'Classic', desc: 'Traditional comic style' },
            { id: 'modern', name: 'Modern', desc: 'Clean and minimalist' },
            { id: 'rounded', name: 'Rounded', desc: 'Soft friendly bubbles' },
            { id: 'sharp', name: 'Sharp', desc: 'Edgy dramatic style' }
          ].map((style) => (
            <label key={style.id} className="card-interactive p-3 cursor-pointer">
              <input
                type="radio"
                name="bubble-style"
                defaultChecked={style.id === 'classic'}
                disabled={disabled}
                className="sr-only"
              />
              <div>
                <div className="font-medium text-sm text-primary">{style.name}</div>
                <div className="text-xs text-gray-text">{style.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Tail Direction */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold gradient-text">Tail Direction</h4>
        <div className="grid grid-cols-2 gap-2">
          {[
            { id: 'bottom-left', label: '↙ Bottom Left' },
            { id: 'bottom-right', label: '↘ Bottom Right' },
            { id: 'top-left', label: '↖ Top Left' },
            { id: 'top-right', label: '↗ Top Right' }
          ].map((direction) => (
            <label key={direction.id} className="card-interactive p-2 cursor-pointer text-center">
              <input
                type="radio"
                name="tail-direction"
                defaultChecked={direction.id === 'bottom-left'}
                disabled={disabled}
                className="sr-only"
              />
              <span className="text-xs text-gray-text">{direction.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Background Options */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold gradient-text">Background</h4>
        <div className="space-y-2">
          <label className="flex items-center space-x-3 cursor-pointer group">
            <input
              type="radio"
              name="bubble-background"
              defaultChecked
              disabled={disabled}
              className="w-4 h-4 text-primary bg-gray-700 border-gray-600 focus:ring-primary"
            />
            <span className={`text-sm ${disabled ? 'text-gray-600' : 'text-gray-text group-hover:text-primary transition-colors'}`}>
              Opaque White
            </span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer group">
            <input
              type="radio"
              name="bubble-background"
              disabled={disabled}
              className="w-4 h-4 text-primary bg-gray-700 border-gray-600 focus:ring-primary"
            />
            <span className={`text-sm ${disabled ? 'text-gray-600' : 'text-gray-text group-hover:text-primary transition-colors'}`}>
              Transparent
            </span>
          </label>
        </div>
      </div>

      {/* Add Bubble Button */}
      <button
        disabled={disabled}
        className={`
          btn-primary w-full justify-center
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <Plus className="w-4 h-4" />
        Add Bubble
      </button>
    </div>
  )
}

function TextPanel({ canvas, disabled }: { canvas: fabric.Canvas | null; disabled: boolean }) {
  return (
    <div className="p-4 space-y-6">
      {/* Font Family */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold gradient-text">Font Family</h4>
        <select
          disabled={disabled}
          className={`w-full bg-gray-700 text-white text-sm rounded-lg px-3 py-2 border border-gray-600 focus:border-primary focus:outline-none ${
            disabled ? 'cursor-not-allowed opacity-50' : ''
          }`}
        >
          <option>Inter</option>
          <option>Impact</option>
          <option>Comic Sans MS</option>
          <option>Arial</option>
          <option>Helvetica</option>
        </select>
      </div>

      {/* Font Size */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold gradient-text">Font Size</h4>
        <div className="space-y-2">
          <input
            type="range"
            min="12"
            max="48"
            defaultValue="24"
            disabled={disabled}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-text">
            <span>12px</span>
            <span className="text-primary font-semibold">24px</span>
            <span>48px</span>
          </div>
        </div>
      </div>

      {/* Text Color */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold gradient-text">Text Color</h4>
        <div className="flex items-center space-x-3">
          <input
            type="color"
            defaultValue="#000000"
            disabled={disabled}
            className="w-10 h-10 rounded border-2 border-gray-600 cursor-pointer"
          />
          <input
            type="text"
            defaultValue="#000000"
            disabled={disabled}
            className={`flex-1 bg-gray-700 text-white text-sm rounded-lg px-3 py-2 border border-gray-600 focus:border-primary focus:outline-none ${
              disabled ? 'cursor-not-allowed opacity-50' : ''
            }`}
          />
        </div>
      </div>

      {/* Text Alignment */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold gradient-text">Text Alignment</h4>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'left', label: '← Left' },
            { id: 'center', label: '↔ Center' },
            { id: 'right', label: '→ Right' }
          ].map((align) => (
            <label key={align.id} className="card-interactive p-2 cursor-pointer text-center">
              <input
                type="radio"
                name="text-align"
                defaultChecked={align.id === 'center'}
                disabled={disabled}
                className="sr-only"
              />
              <span className="text-xs text-gray-text">{align.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Add Text Button */}
      <button
        disabled={disabled}
        className={`
          btn-primary w-full justify-center
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <Plus className="w-4 h-4" />
        Add Text
      </button>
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