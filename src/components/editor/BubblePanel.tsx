'use client'

import { useState } from 'react'
import * as fabric from 'fabric'
import { Plus } from 'lucide-react'
import { addBubble, BubbleStyle, BubbleTail } from '@/lib/fabric/bubble'

interface BubblePanelProps {
  canvas: fabric.Canvas | null
  disabled?: boolean
}

export default function BubblePanel({ canvas, disabled = false }: BubblePanelProps) {
  const [selectedStyle, setSelectedStyle] = useState<BubbleStyle>('rounded')
  const [selectedTail, setSelectedTail] = useState<BubbleTail>('left')
  const [transparent, setTransparent] = useState(false)

  // Bubble style options
  const bubbleStyles: Array<{ id: BubbleStyle; name: string; desc: string }> = [
    { id: 'rounded', name: 'Rounded', desc: 'Traditional comic style' },
    { id: 'rectangle', name: 'Rectangle', desc: 'Clean and rectangular' },
    { id: 'bruh', name: 'Bruh', desc: 'Exaggerated comic style' }
  ]

  // Tail direction options
  const tailOptions: Array<{ id: BubbleTail; label: string; icon: string }> = [
    { id: 'left', label: 'Left', icon: '↙' },
    { id: 'center', label: 'Center', icon: '↓' },
    { id: 'right', label: 'Right', icon: '↘' }
  ]

  // Handle adding bubble to canvas
  const handleAddBubble = () => {
    if (!canvas || disabled) return

    addBubble(canvas, selectedStyle, selectedTail, {
      left: 200, // Center position
      top: 200,
      transparent
    }).catch(error => {
      console.error('Failed to add bubble:', error)
    })
  }

  return (
    <div className="p-4 space-y-6">
      {/* Bubble Style Selection */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold gradient-text">Bubble Style</h4>
        <div className="space-y-2">
          {bubbleStyles.map((style) => (
            <label key={style.id} className="card-interactive p-3 cursor-pointer">
              <input
                type="radio"
                name="bubble-style"
                value={style.id}
                checked={selectedStyle === style.id}
                onChange={(e) => setSelectedStyle(e.target.value as BubbleStyle)}
                disabled={disabled}
                className="sr-only"
              />
              <div className={`flex items-center space-x-3 ${
                selectedStyle === style.id && !disabled ? 'text-primary' : 'text-gray-text'
              }`}>
                <div className={`w-4 h-4 rounded-full border-2 ${
                  selectedStyle === style.id && !disabled
                    ? 'border-primary bg-primary'
                    : 'border-gray-600'
                }`}>
                  {selectedStyle === style.id && !disabled && (
                    <div className="w-2 h-2 bg-white rounded-full m-0.5" />
                  )}
                </div>
                <div>
                  <div className="font-medium text-sm">{style.name}</div>
                  <div className="text-xs opacity-75">{style.desc}</div>
                </div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Tail Direction Selection */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold gradient-text">Tail Direction</h4>
        <div className="grid grid-cols-3 gap-2">
          {tailOptions.map((tail) => (
            <label key={tail.id} className="card-interactive p-2 cursor-pointer text-center">
              <input
                type="radio"
                name="tail-direction"
                value={tail.id}
                checked={selectedTail === tail.id}
                onChange={(e) => setSelectedTail(e.target.value as BubbleTail)}
                disabled={disabled}
                className="sr-only"
              />
              <div className={`text-lg mb-1 ${
                selectedTail === tail.id && !disabled ? 'text-primary' : 'text-gray-text'
              }`}>
                {tail.icon}
              </div>
              <span className={`text-xs ${
                selectedTail === tail.id && !disabled ? 'text-primary font-medium' : 'text-gray-text'
              }`}>
                {tail.label}
              </span>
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
              checked={!transparent}
              onChange={() => setTransparent(false)}
              disabled={disabled}
              className="w-4 h-4 text-primary bg-gray-700 border-gray-600 focus:ring-primary"
            />
            <span className={`text-sm ${
              disabled ? 'text-gray-600' : 'text-gray-text group-hover:text-primary transition-colors'
            }`}>
              Opaque (White)
            </span>
          </label>
          <label className="flex items-center space-x-3 cursor-pointer group">
            <input
              type="radio"
              name="bubble-background"
              checked={transparent}
              onChange={() => setTransparent(true)}
              disabled={disabled}
              className="w-4 h-4 text-primary bg-gray-700 border-gray-600 focus:ring-primary"
            />
            <span className={`text-sm ${
              disabled ? 'text-gray-600' : 'text-gray-text group-hover:text-primary transition-colors'
            }`}>
              Transparent (85%)
            </span>
          </label>
        </div>
      </div>

      {/* Add Bubble Button */}
      <button
        onClick={handleAddBubble}
        disabled={disabled || !canvas}
        className={`
          btn-primary w-full justify-center
          ${disabled || !canvas ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <Plus className="w-4 h-4" />
        Add Bubble
      </button>

      {/* Instructions */}
      <div className="text-xs text-gray-text space-y-1 pt-2 border-t border-gray-700">
        <p>💡 Click to add a speech bubble to your canvas</p>
        <p>🎯 Drag to position, resize corners to scale</p>
        <p>🗑️ Press Delete key to remove selected bubble</p>
      </div>
    </div>
  )
}