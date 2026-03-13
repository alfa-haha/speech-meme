'use client'

import { useCallback, useEffect, useMemo, useState, useId, useRef } from 'react'
import Image from 'next/image'
import { useSearchParams } from 'next/navigation'
import * as fabric from 'fabric'
import { Copy, Download, RefreshCw, Check } from 'lucide-react'
import { addBubble, BubbleStyle, BubbleTail, BubbleTailSize, getBubblesFromCanvas, removeAllBubbles } from '@/lib/fabric/bubble'
import { useToastActions } from '@/components/ui/Toast'
import { getBubbleSettings, saveBubbleSettings } from '@/lib/store/settings'
import { detectPlatformFeatures, PLATFORM_FALLBACK_SNAPSHOT, type PlatformDetectionSnapshot } from '@/lib/compat/featureDetection'
import { exportPNG, downloadImage } from '@/lib/fabric/export'
import { MAX_EXPORT_PX } from '@/lib/config/export'
import { copyPNG, getCopyLimitations } from '@/lib/fabric/clipboard'
import { useIsSmallScreen } from '@/lib/hooks/useMedia'
import Switch from '@/components/ui/Switch'
import { trackEditorEvent } from '@/lib/metrics/events'
import { getExampleTrackingParams } from '@/lib/content/examples'
import TemplateExportActions from './TemplateExportActions'

interface BubblePanelProps {
  canvas: fabric.Canvas | null
  disabled?: boolean
  imageLoaded?: boolean
  onCreateAnother?: () => void
  active?: boolean
  hideBubbles?: boolean
}

type PreviewItem = {
  tail: BubbleTail
  size: BubbleTailSize
  label: string
  src: string
}

export default function BubblePanel({
  canvas,
  disabled = false,
  imageLoaded = false,
  onCreateAnother,
  active = false,
  hideBubbles = false,
}: BubblePanelProps) {
  const searchParams = useSearchParams()
  const [selectedStyle, setSelectedStyle] = useState<BubbleStyle>('rounded')
  // Which category tab is currently viewed (does NOT auto-apply)
  const [styleTab, setStyleTab] = useState<BubbleStyle>('rounded')
  const [selectedTail, setSelectedTail] = useState<BubbleTail>('left')
  const [selectedTailSize, setSelectedTailSize] = useState<BubbleTailSize>('regular')
  const [transparent, setTransparent] = useState(false)
  const [placeBottom, setPlaceBottom] = useState(false)
  const [placeBoth, setPlaceBoth] = useState(false)
  const [initialized, setInitialized] = useState(false)
  const [platform, setPlatform] = useState<PlatformDetectionSnapshot>(PLATFORM_FALLBACK_SNAPSHOT)
  const [busy, setBusy] = useState<'copy' | 'download' | null>(null)
  const [copied, setCopied] = useState(false)
  const [didAutoAdd, setDidAutoAdd] = useState(false)
  const { error: showError, success } = useToastActions()
  const opQueueRef = useRef<Promise<void>>(Promise.resolve())

  useEffect(() => {
    const settings = getBubbleSettings()
    setSelectedStyle(settings.style)
    setStyleTab(settings.style)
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
    if (!canvas || disabled || !active || hideBubbles) return
    const effectiveSize: BubbleTailSize = style === 'rounded' || style === 'rectangle' ? size : 'regular'

    try {
      opQueueRef.current = opQueueRef.current.then(async () => {
        // Remove existing bubbles (including inside groups), preserve any text content
        removeAllBubbles(canvas, { removeGroupedTexts: false })
        // Add new bubble(s) according to placement toggles
        if (placeBoth) {
          await addBubble(canvas, style, tail, { transparent, tailSize: effectiveSize, position: 'top' })
          await addBubble(canvas, style, tail, { transparent, tailSize: effectiveSize, position: 'bottom' })
        } else if (placeBottom) {
          await addBubble(canvas, style, tail, { transparent, tailSize: effectiveSize, position: 'bottom' })
        } else {
          await addBubble(canvas, style, tail, { transparent, tailSize: effectiveSize, position: 'top' })
        }
      })
      await opQueueRef.current
    } catch (error) {
      console.error('Failed to replace bubble:', error)
      showError(error instanceof Error ? error.message : 'Failed to add bubble.')
    }
  }, [canvas, disabled, active, hideBubbles, transparent, placeBoth, placeBottom, showError])

  // Auto add a default bubble once after image upload
  useEffect(() => {
    if (!canvas) return
    if (!imageLoaded) {
      setDidAutoAdd(false)
      return
    }
    if (!active || hideBubbles) return
    if (didAutoAdd) return
    try {
      const hasAny = getBubblesFromCanvas(canvas).length > 0
      if (!hasAny) {
        setSelectedStyle('rounded')
        setStyleTab('rounded')
        setSelectedTail('left')
        setSelectedTailSize('regular')
        // Queue default add to avoid race with user interactions
        void (async () => {
          opQueueRef.current = opQueueRef.current.then(async () => {
            removeAllBubbles(canvas, { removeGroupedTexts: false })
            await addBubble(canvas, 'rounded', 'left', { transparent, tailSize: 'regular', position: 'top' })
          })
          await opQueueRef.current
        })()
      }
      setDidAutoAdd(true)
    } catch {
      // noop
    }
  }, [canvas, imageLoaded, didAutoAdd, transparent, active, hideBubbles])

  // Re-render bubbles when placement toggles change
  useEffect(() => {
    if (!canvas || !imageLoaded || !active || hideBubbles) return
    void replaceBubbles(selectedStyle, selectedTail, selectedTailSize)
  }, [placeBottom, placeBoth, canvas, imageLoaded, active, hideBubbles, replaceBubbles, selectedStyle, selectedTail, selectedTailSize])

  const isSmallScreen = useIsSmallScreen(true)
  const canCopy = platform.canClipboardPNG && !platform.isMobile
  const showCopy = canCopy && !isSmallScreen
  const idTransparent = useId()
  const idBottom = useId()
  const idBoth = useId()
  const exampleTrackingParams = useMemo(
    () => (searchParams.get('src') === 'examples' ? getExampleTrackingParams(searchParams.get('example_id')) : undefined),
    [searchParams]
  )

  const styleTabs: Array<{ id: BubbleStyle; label: string }> = [
    { id: 'rounded', label: 'Rounded Bubble' },
    { id: 'rectangle', label: 'Rectangle Bubble' },
    { id: 'bruh', label: 'Bruh Bubble' }
  ]

  const previews: PreviewItem[] = useMemo(() => {
    const make = (tail: BubbleTail, size: BubbleTailSize, label: string, src: string): PreviewItem => ({ tail, size, label, src })
    if (styleTab === 'rounded') {
      return [
        make('left', 'regular', 'Tail Left', '/bubbles/tail_left.png'),
        make('center', 'regular', 'Tail Center', '/bubbles/tail_center.png'),
        make('right', 'regular', 'Tail Right', '/bubbles/tail_right.png'),
        make('left', 'big', 'Big Tail Left', '/bubbles/big_tail_left.png'),
        make('center', 'big', 'Big Tail Center', '/bubbles/big_tail_center.png'),
        make('right', 'big', 'Big Tail Right', '/bubbles/big_tail_right.png'),
      ]
    }
    if (styleTab === 'rectangle') {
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
  }, [styleTab])

  const handlePreviewClick = (item: PreviewItem) => {
    setSelectedTail(item.tail)
    setSelectedTailSize(item.size)
    // Apply style chosen from the currently viewed tab
    setSelectedStyle(styleTab)
    trackEditorEvent('style_select', {
      style_kind: 'bubble',
      bubble_style: styleTab,
      bubble_tail: item.tail,
      bubble_tail_size: item.size,
    })
    void replaceBubbles(styleTab, item.tail, item.size)
  }

  const handleDownload = async () => {
    if (!canvas || !imageLoaded) return
    try {
      setBusy('download')
      const result = await exportPNG(canvas, { format: 'png', multiplier: 2, maxWidth: MAX_EXPORT_PX, maxHeight: MAX_EXPORT_PX, quality: 0.9 })
      downloadImage(result)
      trackEditorEvent('download_png', { source: 'bubble_panel', ...exampleTrackingParams })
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
      trackEditorEvent('copy_png', { source: 'bubble_panel', ...exampleTrackingParams })
      success('Copied! Paste it anywhere (Discord/Reddit)')
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch (e) {
      showError('Failed to copy image. Use Download instead.')
      console.error(e)
    } finally {
      setBusy(null)
    }
  }

  return (
    <div id="panel-bubble" className="space-y-6">
      {/* Style tabs: exactly 3 buttons in one row; text can wrap to fit */}
      <div className="grid grid-cols-3 gap-2 mb-2 w-full">
        {styleTabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => {
              const newStyle = tab.id
              // Only switch preview category; do not auto-apply to canvas
              setStyleTab(newStyle)
              // When viewing 'bruh', previews only show regular tails; keep applied selection unchanged
            }}
            className={`min-h-[44px] px-3 py-2 rounded-full border w-full text-center text-sm leading-tight whitespace-normal transition-colors ${styleTab === tab.id ? 'bg-primary text-white border-transparent font-semibold' : 'bg-transparent border-gray-600 text-gray-300 hover:text-white'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* WYSIWYG previews: 2 columns on mobile, 3 on larger screens */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4" role="radiogroup" aria-label="Bubble tail previews">
        {previews.map((item, idx) => {
          // Only mark selected if the viewed category equals the applied one
          const isSelected = (styleTab === selectedStyle) && item.tail === selectedTail && (selectedStyle === 'bruh' || item.size === selectedTailSize)
          return (
            <button
              key={`${item.tail}-${item.size}-${idx}`}
              onClick={() => handlePreviewClick(item)}
              disabled={disabled || !imageLoaded}
              role="radio"
              aria-checked={isSelected}
              className={`relative card-choice border transition-shadow overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] ${
                disabled || !imageLoaded ? 'opacity-60 cursor-not-allowed' : 'hover:shadow-md hover:scale-[1.02]'
              } ${isSelected ? 'border-[4px] border-[var(--primary-color)] shadow-[var(--shadow-glow)] selected-shine' : 'border-gray-200'} bg-white`}
              style={{ height: 140 }}
              title={item.label}
            >
              {/* Name label (top-left, improved spacing) */}
              <div className={`absolute top-3 left-3 text-sm font-semibold leading-none ${isSelected ? 'text-[var(--primary-color)]' : 'text-gray-800'}`}>
                {item.label}
              </div>
              {/* Selected checkmark */}
              {isSelected && (
                <div className="absolute top-2 right-2 bg-[var(--primary-color)] text-white rounded-full p-1 shadow animate-pop-in">
                  <Check className="w-5 h-5" />
                </div>
              )}
              {/* Content: mirror previews only in Bottom-only mode (not in Both) */}
              <div
                className="w-full h-full flex items-center justify-center bg-white pt-6"
                style={{ transform: placeBottom && !placeBoth ? 'scaleY(-1)' : 'none' }}
              >
                <Image src={item.src} alt={item.label} className="max-w-[90%] max-h-[80%] object-contain" width={96} height={96} />
              </div>
            </button>
          )
        })}
      </div>

      {/* Options under previews */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <Switch
            checked={transparent}
            onCheckedChange={(ck) => setTransparent(ck)}
            aria-labelledby={`${idTransparent}-label`}
          />
          <span id={`${idTransparent}-label`} className="text-base font-semibold text-white">Transparent Speech Bubble</span>
        </div>
        <div className="flex items-center gap-3">
          <Switch
            checked={placeBottom}
            onCheckedChange={(ck) => {
              setPlaceBottom(() => {
                const nv = ck
                if (nv) setPlaceBoth(false)
                return nv
              })
            }}
            aria-labelledby={`${idBottom}-label`}
          />
          <span id={`${idBottom}-label`} className="text-base font-semibold text-white">Bottom Speech Bubble</span>
        </div>
        <div className="flex items-center gap-3">
          <Switch
            checked={placeBoth}
            onCheckedChange={(ck) => {
              setPlaceBoth(() => {
                const nv = ck
                if (nv) setPlaceBottom(false)
                return nv
              })
            }}
            aria-labelledby={`${idBoth}-label`}
          />
          <span id={`${idBoth}-label`} className="text-base font-semibold text-white">Top & Bottom Speech Bubble</span>
        </div>
      </div>

      {/* Actions: on mobile show Download + Create in one row; hide Copy */}
      <div className="flex flex-row gap-3 pt-2">
        {/* Download */}
        <button
          onClick={handleDownload}
          disabled={!canvas || !imageLoaded || busy === 'download'}
          className={`btn-primary btn-mobile-compact flex-1 sm:flex-none text-xs sm:text-sm whitespace-nowrap tracking-tight ${(!canvas || !imageLoaded) ? 'opacity-50 cursor-not-allowed' : ''}`}
          style={{ minWidth: 0 }}
        >
          {busy === 'download' ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
          Download
        </button>

        <TemplateExportActions canvas={canvas} disabled={!imageLoaded} />

        {/* Copy (desktop only) */}
        {showCopy && (
          <button
            onClick={handleCopy}
            disabled={!canvas || !imageLoaded || busy === 'copy'}
            className={`btn-secondary btn-outline btn-mobile-compact text-xs sm:text-sm whitespace-nowrap tracking-tight ${(!canvas || !imageLoaded) ? 'opacity-50 cursor-not-allowed' : ''}`}
            style={{ minWidth: 0 }}
          >
            {busy === 'copy' ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Copy className="w-4 h-4 mr-2" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        )}

        {/* Create Another */}
        {imageLoaded && (
          <button
            onClick={() => onCreateAnother?.()}
            className="btn-secondary btn-mobile-compact flex-1 sm:flex-none text-xs sm:text-sm whitespace-nowrap tracking-tight"
            style={{ minWidth: 0 }}
          >
            Create Another
          </button>
        )}
      </div>
    </div>
  )
}
