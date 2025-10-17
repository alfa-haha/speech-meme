'use client'

import { useState } from 'react'
import * as fabric from 'fabric'

interface ToolbarProps {
  canvas: fabric.Canvas | null
  imageLoaded: boolean
  onClearCanvas: () => void
}

type TabType = 'bubble' | 'text' | 'export'

export default function Toolbar({ canvas, imageLoaded, onClearCanvas }: ToolbarProps) {
  const [activeTab, setActiveTab] = useState<TabType>('bubble')

  const tabs = [
    { id: 'bubble' as TabType, label: 'Bubble', icon: '💬' },
    { id: 'text' as TabType, label: 'Text', icon: '📝' },
    { id: 'export' as TabType, label: 'Export', icon: '📤' },
  ]

  return (
    <div className="bg-gray-800/50 rounded-lg p-4 h-full flex flex-col">
      {/* Tab Headers */}
      <div className="flex space-x-1 mb-6 bg-gray-900/50 rounded-lg p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex-1 flex items-center justify-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200
              ${activeTab === tab.id
                ? 'bg-primary text-white shadow-sm'
                : 'text-gray-text hover:text-light-text hover:bg-gray-700/50'
              }
            `}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1">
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
    <div className="space-y-4">
      <div className="text-center">
        <p className="text-gray-text text-sm mb-4">Bubble Styles</p>
      </div>

      {/* Bubble Styles */}
      <div className="space-y-3">
        <p className="text-light-text text-sm font-medium">Style</p>
        <div className="space-y-2">
          {['Rounded', 'Rectangle', 'Bruh'].map((style) => (
            <button
              key={style}
              disabled={disabled}
              className={`
                w-full px-3 py-2 text-left rounded-md transition-colors duration-200 text-sm
                ${disabled
                  ? 'bg-gray-700/30 text-gray-600 cursor-not-allowed'
                  : 'bg-gray-700/50 text-gray-text hover:bg-gray-700 hover:text-light-text'
                }
              `}
            >
              {style}
            </button>
          ))}
        </div>
      </div>

      {/* Tail Direction */}
      <div className="space-y-3">
        <p className="text-light-text text-sm font-medium">Tail Direction</p>
        <div className="grid grid-cols-3 gap-2">
          {['Left', 'Center', 'Right'].map((direction) => (
            <button
              key={direction}
              disabled={disabled}
              className={`
                px-2 py-2 text-center rounded-md transition-colors duration-200 text-xs
                ${disabled
                  ? 'bg-gray-700/30 text-gray-600 cursor-not-allowed'
                  : 'bg-gray-700/50 text-gray-text hover:bg-gray-700 hover:text-light-text'
                }
              `}
            >
              {direction}
            </button>
          ))}
        </div>
      </div>

      {/* Transparency */}
      <div className="space-y-3">
        <p className="text-light-text text-sm font-medium">Background</p>
        <div className="space-y-2">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="radio"
              name="transparency"
              defaultChecked
              disabled={disabled}
              className="w-4 h-4 text-primary bg-gray-700 border-gray-600 focus:ring-primary"
            />
            <span className={`text-sm ${disabled ? 'text-gray-600' : 'text-gray-text'}`}>
              Opaque
            </span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="radio"
              name="transparency"
              disabled={disabled}
              className="w-4 h-4 text-primary bg-gray-700 border-gray-600 focus:ring-primary"
            />
            <span className={`text-sm ${disabled ? 'text-gray-600' : 'text-gray-text'}`}>
              Transparent
            </span>
          </label>
        </div>
      </div>

      {/* Add Bubble Button */}
      <button
        disabled={disabled}
        className={`
          w-full px-4 py-2 rounded-md font-medium transition-all duration-200 text-sm
          ${disabled
            ? 'bg-gray-700/30 text-gray-600 cursor-not-allowed'
            : 'bg-primary hover:bg-primary-hover text-white glow-effect'
          }
        `}
      >
        + Add Bubble
      </button>
    </div>
  )
}

function TextPanel({ canvas, disabled }: { canvas: fabric.Canvas | null; disabled: boolean }) {
  return (
    <div className="space-y-4">
      <div className="text-center">
        <p className="text-gray-text text-sm mb-4">Text Settings</p>
      </div>

      {/* Font Family */}
      <div className="space-y-2">
        <p className="text-light-text text-sm font-medium">Font</p>
        <select
          disabled={disabled}
          className={`
            w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-md text-sm
            ${disabled ? 'cursor-not-allowed opacity-50' : 'focus:border-primary focus:outline-none'}
          `}
        >
          <option>Inter</option>
          <option>Impact</option>
          <option>Comic Sans MS</option>
          <option>Arial</option>
        </select>
      </div>

      {/* Font Size */}
      <div className="space-y-2">
        <p className="text-light-text text-sm font-medium">Size</p>
        <input
          type="range"
          min="12"
          max="48"
          defaultValue="20"
          disabled={disabled}
          className="w-full"
        />
        <div className="text-center text-gray-text text-sm">20px</div>
      </div>

      {/* Text Color */}
      <div className="space-y-2">
        <p className="text-light-text text-sm font-medium">Color</p>
        <div className="flex items-center space-x-2">
          <input
            type="color"
            defaultValue="#FFFFFF"
            disabled={disabled}
            className="w-8 h-8 bg-gray-700 border border-gray-600 rounded cursor-pointer"
          />
          <input
            type="text"
            defaultValue="#FFFFFF"
            disabled={disabled}
            className={`
              flex-1 px-2 py-1 bg-gray-700/50 border border-gray-600 rounded text-sm
              ${disabled ? 'cursor-not-allowed opacity-50' : 'focus:border-primary focus:outline-none'}
            `}
          />
        </div>
      </div>

      {/* Text Alignment */}
      <div className="space-y-2">
        <p className="text-light-text text-sm font-medium">Alignment</p>
        <div className="grid grid-cols-3 gap-2">
          {['Left', 'Center', 'Right'].map((align) => (
            <button
              key={align}
              disabled={disabled}
              className={`
                px-2 py-2 text-center rounded-md transition-colors duration-200 text-xs
                ${disabled
                  ? 'bg-gray-700/30 text-gray-600 cursor-not-allowed'
                  : 'bg-gray-700/50 text-gray-text hover:bg-gray-700 hover:text-light-text'
                }
              `}
            >
              {align}
            </button>
          ))}
        </div>
      </div>

      {/* Add Text Button */}
      <button
        disabled={disabled}
        className={`
          w-full px-4 py-2 rounded-md font-medium transition-all duration-200 text-sm
          ${disabled
            ? 'bg-gray-700/30 text-gray-600 cursor-not-allowed'
            : 'bg-primary hover:bg-primary-hover text-white glow-effect'
          }
        `}
      >
        + Add Text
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
    <div className="space-y-4">
      <div className="text-center">
        <p className="text-gray-text text-sm mb-4">Export Options</p>
      </div>

      {/* Export Format */}
      <div className="space-y-2">
        <p className="text-light-text text-sm font-medium">Format</p>
        <div className="space-y-2">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="radio"
              name="format"
              defaultChecked
              className="w-4 h-4 text-primary bg-gray-700 border-gray-600 focus:ring-primary"
            />
            <span className="text-sm text-gray-text">PNG</span>
          </label>
        </div>
      </div>

      {/* Quality Settings */}
      <div className="space-y-2">
        <p className="text-light-text text-sm font-medium">Quality</p>
        <select className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-md text-sm focus:border-primary focus:outline-none">
          <option>High (2x)</option>
          <option>Medium (1.5x)</option>
          <option>Low (1x)</option>
        </select>
      </div>

      {/* Actions */}
      <div className="space-y-2 pt-4">
        <button
          disabled={!imageLoaded}
          className={`
            w-full px-4 py-2 rounded-md font-medium transition-all duration-200 text-sm
            ${!imageLoaded
              ? 'bg-gray-700/30 text-gray-600 cursor-not-allowed'
              : 'bg-primary hover:bg-primary-hover text-white glow-effect'
            }
          `}
        >
          Generate Image
        </button>

        <button
          disabled={!imageLoaded}
          className={`
            w-full px-4 py-2 rounded-md font-medium transition-colors duration-200 text-sm
            ${!imageLoaded
              ? 'bg-gray-700/30 text-gray-600 cursor-not-allowed'
              : 'bg-gray-700 hover:bg-gray-600 text-gray-text'
            }
          `}
        >
          Copy to Clipboard
        </button>

        <button
          disabled={!imageLoaded}
          className={`
            w-full px-4 py-2 rounded-md font-medium transition-colors duration-200 text-sm
            ${!imageLoaded
              ? 'bg-gray-700/30 text-gray-600 cursor-not-allowed'
              : 'bg-gray-700 hover:bg-gray-600 text-gray-text'
            }
          `}
        >
          Download Image
        </button>

        <button
          onClick={onClearCanvas}
          className="w-full px-4 py-2 border border-gray-600 hover:border-gray-500 text-gray-text hover:text-light-text rounded-md font-medium transition-colors duration-200 text-sm"
        >
          Start New
        </button>
      </div>
    </div>
  )
}