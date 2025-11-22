'use client'

import { useEffect, useMemo, useState, useId, useRef } from 'react'
import * as fabric from 'fabric'
import { Download, Copy, RefreshCw, Check } from 'lucide-react'
import { getTextSettings } from '@/lib/store/settings'
import { applyTextPresetToTextbox, createTextboxFromPreset, TEXT_PRESETS, type TextPresetId } from '@/lib/presets'
import { getTextboxesFromCanvas } from '@/lib/fabric/text'
import { attachTextboxConstraints, ensureTextboxWidth, placeTextboxBottomQuarter } from '@/lib/fabric/textBounds'
import { attachTextboxControls, attachTextboxClickToEdit } from '@/lib/fabric/textControls'
import { enterEditingWithCaret } from '@/lib/fabric/textEditing'
import { removeAllBubbles, addBubble, getBubblesFromCanvas, type BubbleStyle, type BubbleTail, type BubbleTailSize } from '@/lib/fabric/bubble'
import { removeAllBubblesKeepText } from '@/lib/fabric/cleanup'
import Switch from '@/components/ui/Switch'

import { useToastActions } from '@/components/ui/Toast'
import { detectPlatformFeatures, PLATFORM_FALLBACK_SNAPSHOT, type PlatformDetectionSnapshot } from '@/lib/compat/featureDetection'
import { exportPNG, downloadImage } from '@/lib/fabric/export'
import { MAX_EXPORT_PX } from '@/lib/config/export'
import { copyPNG, getCopyLimitations } from '@/lib/fabric/clipboard'
import { useIsSmallScreen } from '@/lib/hooks/useMedia'

interface TextPanelProps {
  canvas: fabric.Canvas | null
  disabled?: boolean
  onCreateAnother?: () => void
  active?: boolean
}

type PresetPreview = { id: TextPresetId; label: string; dataUrl: string | null }

export default function TextPanel({ canvas, disabled = false, onCreateAnother, active = false }: TextPanelProps) {
  const [selectedPreset, setSelectedPreset] = useState<TextPresetId>('memeClassic')
  const [previews, setPreviews] = useState<Record<TextPresetId, string | null>>({
    memeClassic: null,
    cleanDialogue: null,
    animeSubtitle: null,
    funnyCartoon: null,
    boldEmphasis: null
  })
  const [platform, setPlatform] = useState<PlatformDetectionSnapshot>(PLATFORM_FALLBACK_SNAPSHOT)
  const isSmallScreen = useIsSmallScreen(true)
  const [busy, setBusy] = useState<'copy' | 'download' | null>(null)
  const [copied, setCopied] = useState(false)
  const { error: showError, success } = useToastActions()
  const [noBubbles, setNoBubbles] = useState(false)
  const idNoBubbles = useId()
  const bubblesSnapshotRef = useRef<
    Array<{ style: BubbleStyle; tail: BubbleTail; tailSize: BubbleTailSize; position: 'top' | 'bottom'; transparent: boolean }>
  | null>(null)

  // Helper: capture current bubbles as a minimal, restorable snapshot
  const snapshotBubbles = (canvas: fabric.Canvas): Array<{ style: BubbleStyle; tail: BubbleTail; tailSize: BubbleTailSize; position: 'top' | 'bottom'; transparent: boolean }> => {
    const imgs = getBubblesFromCanvas(canvas)
    const snaps: Array<{ style: BubbleStyle; tail: BubbleTail; tailSize: BubbleTailSize; position: 'top' | 'bottom'; transparent: boolean }> = []
    for (const img of imgs) {
      // Infer style/tail/tailSize from asset src
      const el = img.getElement() as HTMLImageElement | undefined
      const src = (el?.src || '').toLowerCase()
      let style: BubbleStyle = 'rounded'
      if (src.includes('rectangle')) style = 'rectangle'
      else if (src.includes('bruh')) style = 'bruh'

      let tail: BubbleTail = 'left'
      if (src.includes('tail_center')) tail = 'center'
      else if (src.includes('tail_right')) tail = 'right'
      else if (src.includes('tail_left')) tail = 'left'

      let tailSize: BubbleTailSize = 'regular'
      if (src.includes('big_tail')) tailSize = 'big'
      if (style === 'bruh') tailSize = 'regular'

      // Position: prefer stored meta; fallback to flipY (bottom bubbles are flipped vertically)
      const anyImg = img as unknown as { smPosition?: 'top' | 'bottom' }
      const position: 'top' | 'bottom' = anyImg.smPosition ?? (img.flipY ? 'bottom' : 'top')

      const transparent = (img.opacity ?? 1) < 1
      snaps.push({ style, tail, tailSize, position, transparent })
    }
    return snaps
  }

  // Load persisted minimal text settings (future use)
  useEffect(() => {
    const settings = getTextSettings()
    void settings // reserved for future persistence of preset id
    setPlatform(detectPlatformFeatures())
  }, [])

  // Monitor canvas selection changes
  useEffect(() => {
    if (!canvas) return
    const onSel = (e: { selected?: fabric.Object[] }) => {
      const obj = e.selected?.[0]
      if (obj && obj.type === 'textbox' && obj instanceof fabric.Textbox) {
        setSelectedPreset('memeClassic') // neutral; preset detection skipped for now
        // Attach constraints if not yet
        attachTextboxConstraints(canvas, obj)
        attachTextboxControls(canvas, obj)
        attachTextboxClickToEdit(obj)
      }
    }
    canvas.on('selection:created', onSel)
    canvas.on('selection:updated', onSel)
    return () => {
      canvas.off('selection:created', onSel)
      canvas.off('selection:updated', onSel)
    }
  }, [canvas])

  // On switching to Caption tab: remove any bubbles; auto add Preset A if no text; enter edit mode
  useEffect(() => {
    if (!canvas || disabled || !active) return
    // Remove all bubbles (and their grouped texts) when entering Caption
    try {
      removeAllBubbles(canvas, { removeGroupedTexts: true })
    } catch { /* ignore */ }

    // Enforce single caption textbox with Preset A as default
    const all = getTextboxesFromCanvas(canvas)
    let tb: fabric.Textbox | null = null
    if (all.length === 0) {
      tb = createTextboxFromPreset(canvas, 'memeClassic')
      attachTextboxConstraints(canvas, tb)
      attachTextboxControls(canvas, tb)
      attachTextboxClickToEdit(tb)
    } else {
      // Keep the first, remove others to ensure mutual exclusivity
      tb = all[0]
      all.slice(1).forEach(t => canvas.remove(t))
      // Apply Preset A to the kept textbox
      applyTextPresetToTextbox(tb, TEXT_PRESETS.memeClassic)
      ensureTextboxWidth(canvas, tb)
      attachTextboxConstraints(canvas, tb)
      attachTextboxControls(canvas, tb)
      attachTextboxClickToEdit(tb)
    }

    if (tb) {
      // Enter editing with visible caret and keep controls
      enterEditingWithCaret(tb, canvas)
      setSelectedPreset('memeClassic')
    }
  }, [canvas, disabled, active])

  // Build previews offscreen using Fabric
  useEffect(() => {
    let mounted = true
    async function buildPreviews() {
      const entries = Object.entries(TEXT_PRESETS) as Array<[TextPresetId, typeof TEXT_PRESETS[TextPresetId]]>
      const next: Record<TextPresetId, string> = {} as Record<TextPresetId, string>
      for (const [id, preset] of entries) {
        const W = 300
        const H = 140
        const canvasEl = document.createElement('canvas')
        canvasEl.width = W
        canvasEl.height = H
        const sc = new fabric.StaticCanvas(canvasEl, { backgroundColor: '#ffffff' })
        const tb = new fabric.Textbox('bottom caption here！', {
          left: W / 2,
          top: H / 2,
          width: Math.round(W * 0.82),
          fontSize: 28,
          lineHeight: preset.style.lineHeight ?? 1.2,
          textAlign: preset.style.textAlign ?? 'center',
          originX: 'center',
          originY: 'center',
          editable: false
        })
        applyTextPresetToTextbox(tb as fabric.Textbox, preset)
        if (!preset.style.background) {
          tb.set('backgroundColor', undefined)
        }
        sc.add(tb)
        sc.renderAll()
        const url = sc.toDataURL({ format: 'png', multiplier: 1, quality: 0.92 })
        sc.dispose()
        next[id] = url
      }
      if (mounted) setPreviews(prev => ({ ...prev, ...next }))
    }
    // Build once on mount
    buildPreviews()
    return () => { mounted = false }
  }, [])

  const presetList: PresetPreview[] = useMemo(() => [
    { id: 'memeClassic', label: 'Preset A — Classic Meme', dataUrl: previews.memeClassic },
    { id: 'cleanDialogue', label: 'Preset B — Clean Dialogue', dataUrl: previews.cleanDialogue },
    { id: 'animeSubtitle', label: 'Preset C — Anime Subtitle', dataUrl: previews.animeSubtitle },
    { id: 'funnyCartoon', label: 'Preset D — Funny Cartoon', dataUrl: previews.funnyCartoon },
    { id: 'boldEmphasis', label: 'Preset E — Bold Emphasis', dataUrl: previews.boldEmphasis },
  ], [previews])

  const applyOrCreate = (id: TextPresetId) => {
    if (!canvas || disabled) return
    const preset = TEXT_PRESETS[id]
    const activeObj = canvas.getActiveObject()
    const all = getTextboxesFromCanvas(canvas)

    let target: fabric.Textbox | null = null
    if (activeObj && activeObj.type === 'textbox' && activeObj instanceof fabric.Textbox) {
      target = activeObj
    } else if (all.length > 0) {
      target = all[0]
    }

    if (!target) {
      // Create single textbox
      target = createTextboxFromPreset(canvas, id)
      attachTextboxConstraints(canvas, target)
      attachTextboxControls(canvas, target)
      attachTextboxClickToEdit(target)
      placeTextboxBottomQuarter(canvas, target)
    } else {
      // Apply preset to existing, and remove any extras to enforce single caption
      applyTextPresetToTextbox(target, preset)
      ensureTextboxWidth(canvas, target)
      attachTextboxConstraints(canvas, target)
      attachTextboxControls(canvas, target)
      attachTextboxClickToEdit(target)
      all.filter(t => t !== target).forEach(t => canvas.remove(t))
    }

    // Enter editing state for clarity
    enterEditingWithCaret(target, canvas)

    setSelectedPreset(id)
  }

  return (
    <div className="space-y-6">
      {/* WYSIWYG preset previews */}
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4" role="radiogroup" aria-label="Text preset previews">
        {presetList.map((p) => {
          const isSelected = selectedPreset === p.id
          return (
            <button
              key={p.id}
              onClick={() => applyOrCreate(p.id)}
              disabled={disabled || !canvas}
              role="radio"
              aria-checked={isSelected}
              className={`relative card-choice border transition-shadow overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] ${
                disabled || !canvas ? 'opacity-60 cursor-not-allowed' : 'hover:shadow-md hover:scale-[1.02]'
              } ${isSelected ? 'border-[4px] border-[var(--primary-color)] shadow-[var(--shadow-glow)] selected-shine' : 'border-gray-200'} bg-white`}
              style={{ height: 140 }}
            >
              <div className="w-full h-full flex items-center justify-center bg-white">
                {p.dataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.dataUrl} alt={p.label} className="max-w-[90%] max-h-[80%] object-contain" />
                ) : (
                  <div className="text-gray-400 text-xs flex items-center gap-2">
                    <RefreshCw className="w-3 h-3 animate-spin" />
                    Generating preview...
                  </div>
                )}
              </div>
              {isSelected && (
                <div className="absolute top-2 right-2 bg-[var(--primary-color)] text-white rounded-full p-1 shadow animate-pop-in">
                  <Check className="w-5 h-5" />
                </div>
              )}
            </button>
          )
        })}
      </div>

      {/* Option: remove all bubbles and keep caption */}
      <div className="flex items-center gap-3">
        <Switch
          checked={noBubbles}
          onCheckedChange={async (ck) => {
            setNoBubbles(ck)
            if (!canvas || disabled) return
            if (ck) {
              // Take snapshot then remove
              bubblesSnapshotRef.current = snapshotBubbles(canvas)
              removeAllBubblesKeepText(canvas)
            } else {
              // Restore from snapshot
              const snaps = bubblesSnapshotRef.current
              if (snaps && snaps.length > 0) {
                for (const s of snaps) {
                  try {
                    await addBubble(canvas, s.style, s.tail, { transparent: s.transparent, tailSize: s.tailSize, position: s.position })
                  } catch (e) {
                    console.error('Failed to restore bubble', e)
                  }
                }
              }
              bubblesSnapshotRef.current = null
            }
          }}
          aria-labelledby={`${idNoBubbles}-label`}
          disabled={!canvas || disabled}
        />
        <span id={`${idNoBubbles}-label`} className="text-base font-semibold">No Speech Bubbles (keep caption)</span>
      </div>

      {/* Actions: mobile shows Download + Create in one row; hide Copy on mobile */}
      <div className="flex flex-row gap-3 pt-2">
        {/* Download */}
        <button
          onClick={async () => {
            if (!canvas || disabled) return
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
          }}
          disabled={!canvas || disabled || busy === 'download'}
          className={`btn-primary btn-mobile-compact flex-1 sm:flex-none text-xs sm:text-sm whitespace-nowrap tracking-tight ${(!canvas || disabled) ? 'opacity-50 cursor-not-allowed' : ''}`}
          style={{ minWidth: 0 }}
        >
          {busy === 'download' ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
          Download
        </button>

        {/* Copy (desktop only) */}
        {platform.canClipboardPNG && !platform.isMobile && !isSmallScreen && (
          <button
            onClick={async () => {
              if (!canvas || disabled) return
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
                setCopied(true)
                setTimeout(() => setCopied(false), 1500)
              } catch (e) {
                showError('Failed to copy image. Use Download instead.')
                console.error(e)
              } finally {
                setBusy(null)
              }
            }}
            disabled={!canvas || disabled || busy === 'copy'}
            className={`btn-secondary btn-outline btn-mobile-compact text-xs sm:text-sm whitespace-nowrap tracking-tight ${(!canvas || disabled) ? 'opacity-50 cursor-not-allowed' : ''}`}
            style={{ minWidth: 0 }}
          >
            {busy === 'copy' ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Copy className="w-4 h-4 mr-2" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        )}

        {/* Create Another */}
        {!disabled && (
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
