'use client'

import { useState, useEffect } from 'react'
import * as fabric from 'fabric'
import { Plus, Type } from 'lucide-react'
import {
  addTextbox,
  setTextboxFontSize,
  setTextboxColor,
  setTextboxAlignment,
  setTextboxFontFamily,
  getTextboxesFromCanvas
} from '@/lib/fabric/text'

interface TextPanelProps {
  canvas: fabric.Canvas | null
  disabled?: boolean
}

export default function TextPanel({ canvas, disabled = false }: TextPanelProps) {
  const [selectedTextbox, setSelectedTextbox] = useState<fabric.Textbox | null>(null)
  const [fontSize, setFontSize] = useState(24)
  const [textColor, setTextColor] = useState('#000000')
  const [textAlign, setTextAlign] = useState<'left' | 'center' | 'right'>('left')
  const [fontFamily, setFontFamily] = useState('Inter')

  // Font options (simplified as requested)
  const fontOptions = [
    { value: 'Inter', label: 'Inter' },
    { value: 'Impact', label: 'Impact' },
    { value: 'Comic Sans MS', label: 'Comic Sans' }
  ]

  // Alignment options
  const alignmentOptions = [
    { value: 'left', label: '← Left', icon: '↖' },
    { value: 'center', label: '↔ Center', icon: '↕' },
    { value: 'right', label: '→ Right', icon: '↗' }
  ]

  // Monitor canvas selection changes
  useEffect(() => {
    if (!canvas) return

    const handleSelectionCreated = (e: fabric.IEvent) => {
      const obj = e.selected?.[0]
      if (obj && obj.type === 'textbox' && obj instanceof fabric.Textbox) {
        setSelectedTextbox(obj)
        // Update UI to match textbox properties
        setFontSize(obj.fontSize || 24)
        setTextColor((obj.fill as string) || '#000000')
        setTextAlign((obj.textAlign as 'left' | 'center' | 'right') || 'left')
        setFontFamily((obj.fontFamily as string) || 'Inter')
      }
    }

    const handleSelectionUpdated = (e: fabric.IEvent) => {
      const obj = e.selected?.[0]
      if (obj && obj.type === 'textbox' && obj instanceof fabric.Textbox) {
        setSelectedTextbox(obj)
        // Update UI to match textbox properties
        setFontSize(obj.fontSize || 24)
        setTextColor((obj.fill as string) || '#000000')
        setTextAlign((obj.textAlign as 'left' | 'center' | 'right') || 'left')
        setFontFamily((obj.fontFamily as string) || 'Inter')
      } else {
        setSelectedTextbox(null)
      }
    }

    const handleSelectionCleared = () => {
      setSelectedTextbox(null)
    }

    canvas.on('selection:created', handleSelectionCreated)
    canvas.on('selection:updated', handleSelectionUpdated)
    canvas.on('selection:cleared', handleSelectionCleared)

    return () => {
      canvas.off('selection:created', handleSelectionCreated)
      canvas.off('selection:updated', handleSelectionUpdated)
      canvas.off('selection:cleared', handleSelectionCleared)
    }
  }, [canvas])

  // Handle adding new textbox
  const handleAddText = () => {
    if (!canvas || disabled) return

    const textbox = addTextbox(canvas, 'Type here...', {
      fontSize,
      fill: textColor,
      textAlign,
      fontFamily
    })

    setSelectedTextbox(textbox)
  }

  // Handle font size change
  const handleFontSizeChange = (newSize: number) => {
    setFontSize(newSize)
    if (selectedTextbox) {
      setTextboxFontSize(selectedTextbox, newSize)
    }
  }

  // Handle color change
  const handleColorChange = (newColor: string) => {
    setTextColor(newColor)
    if (selectedTextbox) {
      setTextboxColor(selectedTextbox, newColor)
    }
  }

  // Handle alignment change
  const handleAlignmentChange = (newAlignment: 'left' | 'center' | 'right') => {
    setTextAlign(newAlignment)
    if (selectedTextbox) {
      setTextboxAlignment(selectedTextbox, newAlignment)
    }
  }

  // Handle font family change
  const handleFontFamilyChange = (newFontFamily: string) => {
    setFontFamily(newFontFamily)
    if (selectedTextbox) {
      setTextboxFontFamily(selectedTextbox, newFontFamily)
    }
  }

  return (
    <div className="p-4 space-y-6">
      {/* Font Family */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold gradient-text">Font Family</h4>
        <select
          value={fontFamily}
          onChange={(e) => handleFontFamilyChange(e.target.value)}
          disabled={disabled}
          className={`w-full bg-gray-700 text-white text-sm rounded-lg px-3 py-2 border border-gray-600 focus:border-primary focus:outline-none ${
            disabled ? 'cursor-not-allowed opacity-50' : ''
          }`}
        >
          {fontOptions.map(font => (
            <option key={font.value} value={font.value}>
              {font.label}
            </option>
          ))}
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
            value={fontSize}
            onChange={(e) => handleFontSizeChange(Number(e.target.value))}
            disabled={disabled}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between text-xs text-gray-text">
            <span>12px</span>
            <span className="text-primary font-semibold">{fontSize}px</span>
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
            value={textColor}
            onChange={(e) => handleColorChange(e.target.value)}
            disabled={disabled}
            className="w-10 h-10 rounded border-2 border-gray-600 cursor-pointer"
          />
          <input
            type="text"
            value={textColor}
            onChange={(e) => handleColorChange(e.target.value)}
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
          {alignmentOptions.map((align) => (
            <label key={align.value} className="card-interactive p-2 cursor-pointer text-center">
              <input
                type="radio"
                name="text-align"
                value={align.value}
                checked={textAlign === align.value}
                onChange={(e) => handleAlignmentChange(e.target.value as 'left' | 'center' | 'right')}
                disabled={disabled}
                className="sr-only"
              />
              <div className={`text-lg mb-1 ${
                textAlign === align.value && !disabled ? 'text-primary' : 'text-gray-text'
              }`}>
                {align.icon}
              </div>
              <span className={`text-xs ${
                textAlign === align.value && !disabled ? 'text-primary font-medium' : 'text-gray-text'
              }`}>
                {align.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Add Text Button */}
      <button
        onClick={handleAddText}
        disabled={disabled || !canvas}
        className={`
          btn-primary w-full justify-center
          ${disabled || !canvas ? 'opacity-50 cursor-not-allowed' : ''}
        `}
      >
        <Plus className="w-4 h-4" />
        Add Text
      </button>

      {/* Selected Textbox Info */}
      {selectedTextbox && (
        <div className="text-xs text-gray-text space-y-1 pt-2 border-t border-gray-700">
          <p>✏️ Text selected: {selectedTextbox.text?.slice(0, 20)}{selectedTextbox.text && selectedTextbox.text.length > 20 ? '...' : ''}</p>
          <p>📏 Characters: {selectedTextbox.text?.length || 0} / 120</p>
        </div>
      )}

      {/* Instructions */}
      <div className="text-xs text-gray-text space-y-1 pt-2 border-t border-gray-700">
        <p>💡 Click to add text, then type to edit</p>
        <p>🎯 Select text to change properties</p>
        <p>📐 Drag corners to resize text box</p>
        <p>🗑️ Press Delete key to remove selected text</p>
        <p>⚠️ Text limited to 120 characters</p>
      </div>
    </div>
  )
}