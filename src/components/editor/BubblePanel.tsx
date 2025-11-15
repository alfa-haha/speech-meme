'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Image from 'next/image'
import * as fabric from 'fabric'
import { Copy, Download, RefreshCw } from 'lucide-react'
import { addBubble, BubbleStyle, BubbleTail, BubbleTailSize } from '@/lib/fabric/bubble'
import { getBubblesFromCanvas } from '@/lib/fabric/bubble'
import { useToastActions } from '@/components/ui/Toast'
import { getBubbleSettings, saveBubbleSettings } from '@/lib/store/settings'
import { detectPlatformFeatures, PLATFORM_FALLBACK_SNAPSHOT, type PlatformDetectionSnapshot } from '@/lib/compat/featureDetection'
import { exportPNG, downloadImage } from '@/lib/fabric/export'
import { MAX_EXPORT_PX } from '@/lib/config/export'
import { copyPNG, getCopyLimitations } from '@/lib/fabric/clipboard'

interface BubblePanelProps {
  canvas: fabric.Canvas | null
  disabled?: boolean
  imageLoaded?: boolean
  onCreateAnother?: () => void
}

type PreviewItem = {
  tail: BubbleTail
  size: BubbleTailSize
  label: string
  src: string
}

export default function BubblePanel({ canvas, disabled = false, imageLoaded = false, onCreateAnother }: BubblePanelProps) {
  const [selectedStyle, setSelectedStyle] = useState<BubbleStyle>('rounded')
  const [selectedTail, setSelectedTail] = useState<BubbleTail>('left')
  const [selectedTailSize, setSelectedTailSize] = useState<BubbleTailSize>('regular')
  const [transparent, setTransparent] = useState(false)
  const [placeBottom, setPlaceBottom] = useState(false)
  const [placeBoth, setPlaceBoth] = useState(false)
  const [initialized, setInitialized] = useState(false)
  const [platform, setPlatform] = useState<PlatformDetectionSnapshot>(PLATFORM_FALLBACK_SNAPSHOT)
  const [busy, setBusy] = useState<'copy' | 'download' | null>(null)
  const { error: showError, success } = useToastActions()

  useEffect(() => {
    const settings = getBubbleSettings()
    setSelectedStyle(settings.style)
    setSelectedTail(settings.tail)
    setTransparent(settings.transparent)
    setSelectedTailSize(settings.tailSize)
    setInitialized(true)
    setPlatform(detectPlatformFeatures())
  }, [])

  useEffect(() => {
    if (!initialized) return
    saveBubbleSettings({
      style: selectedStyle,
      tail: selectedTail,
      transparent,
      tailSize: selectedTailSize,
    })
  }, [initialized, selectedStyle, selectedTail, transparent, selectedTailSize])

  // Remove all existing bubble images then add new ones with given style/tail/size
  const replaceBubbles = useCallback(async (style: BubbleStyle, tail: BubbleTail, size: BubbleTailSize) => {
    if (!canvas || disabled) return
    const effectiveSize: BubbleTailSize = style === 'rounded' || style === 'rectangle' ? size : 'regular'

    try {
      // Remove existing bubbles only (keep texts and other objects)
      const existing = getBubblesFromCanvas(canvas)
      existing.forEach(b => canvas.remove(b))
      canvas.requestRenderAll()

      // Add new bubble(s) according to placement toggles
      if (placeBoth) {
        await addBubble(canvas, style, tail, { transparent, tailSize: effectiveSize, position: 'top' })
        await addBubble(canvas, style, tail, { transparent, tailSize: effectiveSize, position: 'bottom' })
      } else if (placeBottom) {
        await addBubble(canvas, style, tail, { transparent, tailSize: effectiveSize, position: 'bottom' })
      } else {
        await addBubble(canvas, style, tail, { transparent, tailSize: effectiveSize, position: 'top' })
      }
    } catch (error) {
      console.error('Failed to replace bubble:', error)
      showError(error instanceof Error ? error.message : 'Failed to add bubble.')
    }
  }, [canvas, disabled, transparent, placeBoth, placeBottom, showError])

  // Auto add a default bubble after image upload
  useEffect(() => {
    if (!canvas || !imageLoaded) return
    try {
      // Only add if there is no bubble yet
      const hasAny = getBubblesFromCanvas(canvas).length > 0
      if (!hasAny) {
        // Ensure default selection states
        setSelectedStyle((s) => s)
        setSelectedTail('left')
        setSelectedTailSize('regular')
        void replaceBubbles(selectedStyle, 'left', 'regular')
      }
    } catch {
      // noop
    }
  }, [canvas, imageLoaded, replaceBubbles, selectedStyle])

  // Re-render bubbles when placement toggles change
  useEffect(() => {
    if (!canvas || !imageLoaded) return
    void replaceBubbles(selectedStyle, selectedTail, selectedTailSize)
  }, [placeBottom, placeBoth, canvas, imageLoaded, replaceBubbles, selectedStyle, selectedTail, selectedTailSize])

  const canCopy = platform.canClipboardPNG && !platform.isMobile

  const styleTabs: Array<{ id: BubbleStyle; label: string }> = [
    { id: 'rounded', label: 'Rounded Bubble' },
    { id: 'rectangle', label: 'Rectangle Bubble' },
    { id: 'bruh', label: 'Bruh Bubble' }
  ]

  const previews: PreviewItem[] = useMemo(() => {
    const make = (tail: BubbleTail, size: BubbleTailSize, label: string, src: string): PreviewItem => ({ tail, size, label, src })
    if (selectedStyle === 'rounded') {
      return [
        make('left', 'regular', 'Tail Left', '/bubbles/tail_left.png'),
        make('center', 'regular', 'Tail Center', '/bubbles/tail_center.png'),
        make('right', 'regular', 'Tail Right', '/bubbles/tail_right.png'),
        make('left', 'big', 'Big Tail Left', '/bubbles/big_tail_left.png'),
        make('center', 'big', 'Big Tail Center', '/bubbles/big_tail_center.png'),
        make('right', 'big', 'Big Tail Right', '/bubbles/big_tail_right.png'),
      ]
    }
    if (selectedStyle === 'rectangle') {
      return [
        make('left', 'regular', 'Tail Left', '/bubbles/rectangle_tail_left.png'),
        make('center', 'regular', 'Tail Center', '/bubbles/rectangle_tail_center.png'),
        make('right', 'regular', 'Tail Right', '/bubbles/rectangle_tail_right.png'),
        make('left', 'big', 'Big Tail Left', '/bubbles/rectangle_big_tail_left.png'),
        make('center', 'big', 'Big Tail Center', '/bubbles/rectangle_big_tail_center.png'),
        make('right', 'big', 'Big Tail Right', '/bubbles/rectangle_big_tail_right.png'),
      ]
    }
    // bruh
    return [
      make('left', 'regular', 'Tail Left', '/bubbles/bruh_tail_left.png'),
      make('center', 'regular', 'Tail Center', '/bubbles/bruh_tail_center.png'),
      make('right', 'regular', 'Tail Right', '/bubbles/bruh_tail_right.png'),
    ]
  }, [selectedStyle])

  const handlePreviewClick = (item: PreviewItem) => {
    setSelectedTail(item.tail)
    setSelectedTailSize(item.size)
    void replaceBubbles(selectedStyle, item.tail, item.size)
  }

  const handleDownload = async () => {
    if (!canvas || !imageLoaded) return
    try {
      setBusy('download')
      const result = await exportPNG(canvas, { format: 'png', multiplier: 2, maxWidth: MAX_EXPORT_PX, maxHeight: MAX_EXPORT_PX, quality: 0.9 })
      downloadImage(result)
      success(`Image downloaded! ${(result.size / 1024).toFixed(1)}KB`)
    } catch (e) {
      showError('Failed to download image.')
      console.error(e)
    } finally {
      setBusy(null)
    }
  }

  const handleCopy = async () => {
    if (!canvas || !imageLoaded || !canCopy) return
    const limitations = getCopyLimitations()
    if (!limitations.supported) {
      showError(limitations.reason || 'Copy not supported')
      return
    }
    try {
      setBusy('copy')
      const result = await exportPNG(canvas, { format: 'png', multiplier: 2, maxWidth: MAX_EXPORT_PX, maxHeight: MAX_EXPORT_PX, quality: 0.85 })
      await copyPNG(result.dataUrl)
      success('Copied! Paste it anywhere (Discord/Reddit)')
    } catch (e) {
      showError('Failed to copy image. Use Download instead.')
      console.error(e)
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold mb-2">Bubble Advanced Settings</h3>

      {/* Style tabs */}
      <div className="flex flex-wrap gap-2 mb-2">
        {styleTabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => {
              const newStyle = tab.id
              setSelectedStyle(newStyle)
              // Adjust size if switching to style without big/regular variants
              const sizeForStyle: BubbleTailSize = newStyle === 'bruh' ? 'regular' : selectedTailSize
              setSelectedTailSize(sizeForStyle)
              // Replace bubble immediately if canvas ready
              if (canvas && imageLoaded) {
                void replaceBubbles(newStyle, selectedTail, sizeForStyle)
              }
            }}
            className={`px-4 py-2 rounded-full border ${selectedStyle === tab.id ? 'bg-primary text-white border-transparent' : 'bg-transparent border-gray-600 text-gray-300'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* WYSIWYG previews */}
      <div className="grid grid-cols-3 gap-3">
        {previews.map((item, idx) => {
          const isSelected = item.tail === selectedTail && (selectedStyle === 'bruh' || item.size === selectedTailSize)
          return (
            <button
              key={`${item.tail}-${item.size}-${idx}`}
              onClick={() => handlePreviewClick(item)}
              disabled={disabled || !imageLoaded}
              className={`relative rounded-lg border transition-shadow overflow-hidden text-left ${
                disabled || !imageLoaded ? 'opacity-60 cursor-not-allowed' : 'hover:shadow-md'
              } ${
                isSelected
                  ? 'bg-[rgba(108,99,255,0.04)] ring-2 ring-[var(--primary-color)] ring-offset-2 ring-offset-white'
                  : 'bg-white'
              }`}
              style={{ height: 120 }}
              title={item.label}
            >
              {/* Name label (top-left, improved spacing) */}
              <div className={`absolute top-3 left-3 text-sm font-semibold leading-none ${isSelected ? 'text-[var(--primary-color)]' : 'text-gray-800'}`}>
                {item.label}
              </div>
              {/* Content: mirror previews only in Bottom-only mode (not in Both) */}
              <div
                className="w-full h-full flex items-center justify-center bg-white pt-6"
                style={{ transform: placeBottom && !placeBoth ? 'scaleY(-1)' : 'none' }}
              >
                <Image src={item.src} alt={item.label} className="max-w-[90%] max-h-[80%] object-contain" width={80} height={80} />
              </div>
            </button>
          )
        })}
      </div>

      {/* Options under previews */}
      <div className="space-y-3">
        <label className="flex items-center gap-3">
          <input type="checkbox" className="form-checkbox" checked={transparent} onChange={() => setTransparent(v => !v)} />
          <span className="text-sm">Transparent Speech Bubble</span>
        </label>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            className="form-checkbox"
            checked={placeBottom}
            onChange={() => { setPlaceBottom(v => { const nv = !v; if (nv) setPlaceBoth(false); return nv }) }}
          />
          <span className="text-sm">Bottom Speech Bubble</span>
        </label>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            className="form-checkbox"
            checked={placeBoth}
            onChange={() => { setPlaceBoth(v => { const nv = !v; if (nv) setPlaceBottom(false); return nv }) }}
          />
          <span className="text-sm">Top & Bottom Speech Bubble</span>
        </label>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        {/* Download */}
        <button
          onClick={handleDownload}
          disabled={!canvas || !imageLoaded || busy === 'download'}
          className={`btn-primary flex-1 sm:flex-none ${(!canvas || !imageLoaded) ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {busy === 'download' ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
          Download
        </button>

        {/* Copy (desktop only) */}
        {canCopy && (
          <button
            onClick={handleCopy}
            disabled={!canvas || !imageLoaded || busy === 'copy'}
            className={`btn-secondary ${(!canvas || !imageLoaded) ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {busy === 'copy' ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Copy className="w-4 h-4 mr-2" />}
            Copy
          </button>
        )}

        {/* Create Another */}
        <button
          onClick={() => onCreateAnother?.()}
          className="btn-secondary"
        >
          Create Another
        </button>
      </div>
    </div>
  )
}
