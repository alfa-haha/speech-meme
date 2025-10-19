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
      <div className="space-y-4">
        <h4 className="text-sm font-semibold gradient-text">Bubble Style</h4>
        <div className="space-y-3">
          {bubbleStyles.map((style) => (
            <label
              key={style.id}
              className={`card-interactive p-4 cursor-pointer relative ${
                selectedStyle === style.id && !disabled ? 'card-selected' : ''
              }`}
            >
              <input
                type="radio"
                name="bubble-style"
                value={style.id}
                checked={selectedStyle === style.id}
                onChange={(e) => setSelectedStyle(e.target.value as BubbleStyle)}
                disabled={disabled}
                className="sr-only"
              />
              <div>
                <div className={`font-medium text-sm ${
                  selectedStyle === style.id && !disabled ? 'text-primary' : 'text-gray-text'
                }`}>
                  {style.name}
                </div>
                <div className="text-xs text-gray-text mt-1">{style.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Tail Direction Selection */}
      <div className="space-y-4">
        <h4 className="text-sm font-semibold gradient-text">Tail Direction</h4>
        <div className="grid grid-cols-3 gap-2">
          {tailOptions.map((tail) => (
            <label
              key={tail.id}
              className={`card-interactive cursor-pointer text-center flex flex-col items-center justify-center w-12 h-12 ${
                selectedTail === tail.id && !disabled
                  ? 'bg-primary text-white'
                  : 'bg-tertiary text-gray-text'
              }`}
            >
              <input
                type="radio"
                name="tail-direction"
                value={tail.id}
                checked={selectedTail === tail.id}
                onChange={(e) => setSelectedTail(e.target.value as BubbleTail)}
                disabled={disabled}
                className="sr-only"
              />
              <div className="text-lg leading-none">
                {tail.icon}
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Background Options */}
      <div className="space-y-4">
        <h4 className="text-sm font-semibold gradient-text">Background</h4>
        <div className="space-y-3">
          <label
            className={`card-interactive p-4 cursor-pointer relative ${
              !transparent && !disabled ? 'card-selected' : ''
            }`}
          >
            <input
              type="radio"
              name="bubble-background"
              checked={!transparent}
              onChange={() => setTransparent(false)}
              disabled={disabled}
              className="sr-only"
            />
            <div>
              <div className={`font-medium text-sm ${
                !transparent && !disabled ? 'text-primary' : 'text-gray-text'
              }`}>
                Opaque (White)
              </div>
              <div className="text-xs text-gray-text mt-1">Solid white background</div>
            </div>
          </label>
          <label
            className={`card-interactive p-4 cursor-pointer relative ${
              transparent && !disabled ? 'card-selected' : ''
            }`}
          >
            <input
              type="radio"
              name="bubble-background"
              checked={transparent}
              onChange={() => setTransparent(true)}
              disabled={disabled}
              className="sr-only"
            />
            <div>
              <div className={`font-medium text-sm ${
                transparent && !disabled ? 'text-primary' : 'text-gray-text'
              }`}>
                Transparent (85%)
              </div>
              <div className="text-xs text-gray-text mt-1">Semi-transparent background</div>
            </div>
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
        style={{ minHeight: '56px' }}
      >
        <Plus className="w-5 h-5" />
        Add Bubble
      </button>

      {/* Instructions */}
      <div className="text-xs text-gray-text space-y-1 pt-2 border-t border-gray-700">
        <p>Click to add a speech bubble to your canvas</p>
        <p>Drag to position, resize corners to scale</p>
        <p>Press Delete key to remove selected bubble</p>
      </div>
    </div>
  )
}