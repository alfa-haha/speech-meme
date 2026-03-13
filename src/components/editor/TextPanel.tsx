'use client'

import { useEffect, useMemo, useState, useId, useRef } from 'react'
import { useSearchParams } from 'next/navigation'
import * as fabric from 'fabric'
import { Download, Copy, RefreshCw, Check } from 'lucide-react'
import { getTextSettings } from '@/lib/store/settings'
import { applyTextPresetToTextbox, createTextboxFromPreset, TEXT_PRESETS, type TextPresetId } from '@/lib/presets'
import { getTextboxesFromCanvas } from '@/lib/fabric/text'
import { attachTextboxConstraints, ensureTextboxWidth, placeTextboxBottomQuarter, getBackgroundBounds, clampTextboxToBackground, shrinkToFitBackground } from '@/lib/fabric/textBounds'
import { attachTextboxControls, attachTextboxClickToEdit } from '@/lib/fabric/textControls'
import { enterEditingWithCaret } from '@/lib/fabric/textEditing'
import { addBubble, getBubblesFromCanvas, type BubbleStyle, type BubbleTail, type BubbleTailSize } from '@/lib/fabric/bubble'
import { removeAllBubblesKeepText } from '@/lib/fabric/cleanup'
import Switch from '@/components/ui/Switch'

import { useToastActions } from '@/components/ui/Toast'
import { detectPlatformFeatures, PLATFORM_FALLBACK_SNAPSHOT, type PlatformDetectionSnapshot } from '@/lib/compat/featureDetection'
import { exportPNG, downloadImage } from '@/lib/fabric/export'
import { MAX_EXPORT_PX } from '@/lib/config/export'
import { copyPNG, getCopyLimitations } from '@/lib/fabric/clipboard'
import { useIsSmallScreen } from '@/lib/hooks/useMedia'
import { trackEditorEvent } from '@/lib/metrics/events'
import { getExampleTrackingParams } from '@/lib/content/examples'
import TemplateExportActions from './TemplateExportActions'

interface TextPanelProps {
  canvas: fabric.Canvas | null
  disabled?: boolean
  onCreateAnother?: () => void
  active?: boolean
  hideBubbles?: boolean
  onHideBubblesChange?: (hidden: boolean) => void
}

type PresetPreview = { id: TextPresetId; label: string; dataUrl: string | null }
type TextSlot = 'single' | 'top' | 'bottom'
type SizeLevel = 'S' | 'M' | 'L'

interface SlotTextbox extends fabric.Textbox {
  smTextSlot?: TextSlot
  smSizeLevel?: SizeLevel
  smBindingsAttached?: boolean
  smPresetId?: TextPresetId
}

const SIZE_LEVELS: Record<SizeLevel, number> = {
  S: 20,
  M: 24,
  L: 32,
}

function toSlotTextbox(tb: fabric.Textbox): SlotTextbox {
  return tb as SlotTextbox
}

function sortByTop(tbs: SlotTextbox[]): SlotTextbox[] {
  return [...tbs].sort((a, b) => (a.top || 0) - (b.top || 0))
}

function nearestSizeLevel(fontSize: number | undefined): SizeLevel {
  const size = fontSize ?? SIZE_LEVELS.M
  const levels: SizeLevel[] = ['S', 'M', 'L']
  let best: SizeLevel = 'M'
  let minDelta = Number.POSITIVE_INFINITY
  for (const lv of levels) {
    const d = Math.abs(size - SIZE_LEVELS[lv])
    if (d < minDelta) {
      minDelta = d
      best = lv
    }
  }
  return best
}

export default function TextPanel({
  canvas,
  disabled = false,
  onCreateAnother,
  active = false,
  hideBubbles = false,
  onHideBubblesChange = () => {},
}: TextPanelProps) {
  const searchParams = useSearchParams()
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
  const [topBottomCaptions, setTopBottomCaptions] = useState(false)
  const [activeSlot, setActiveSlot] = useState<TextSlot | null>(null)
  const [sizeLevel, setSizeLevel] = useState<SizeLevel>('M')
  const [sizeEnabled, setSizeEnabled] = useState(false)
  const idNoBubbles = useId()
  const idTopBottomCaption = useId()
  const exampleTrackingParams = useMemo(
    () => (searchParams.get('src') === 'examples' ? getExampleTrackingParams(searchParams.get('example_id')) : undefined),
    [searchParams]
  )
  const bubblesSnapshotRef = useRef<
    Array<{ style: BubbleStyle; tail: BubbleTail; tailSize: BubbleTailSize; position: 'top' | 'bottom'; transparent: boolean }>
  | null>(null)

  const getAllTextboxes = (): SlotTextbox[] => {
    if (!canvas) return []
    return getTextboxesFromCanvas(canvas).map(toSlotTextbox)
  }

  const ensureTextboxBindings = (tb: SlotTextbox): void => {
    if (!canvas) return
    if (tb.smBindingsAttached) return
    attachTextboxConstraints(canvas, tb)
    attachTextboxControls(canvas, tb)
    attachTextboxClickToEdit(tb)
    tb.smBindingsAttached = true
  }

  const placeTextboxAtRatio = (tb: SlotTextbox, ratio: number): void => {
    if (!canvas) return
    const bounds = getBackgroundBounds(canvas)
    if (!bounds) return
    ensureTextboxWidth(canvas, tb)
    const w = tb.getScaledWidth()
    const h = tb.getScaledHeight()
    const centerX = bounds.left + bounds.width / 2
    const centerY = bounds.top + bounds.height * ratio
    const margin = 12
    let left = Math.round(centerX - w / 2)
    let top = Math.round(centerY - h / 2)
    left = Math.min(Math.max(bounds.left + margin, left), bounds.right - w - margin)
    top = Math.min(Math.max(bounds.top + margin, top), bounds.bottom - h - margin)
    tb.set({ left, top })
    tb.setCoords()
    canvas.requestRenderAll()
  }

  const normalizeTextbox = (tb: SlotTextbox): void => {
    if (!canvas) return
    ensureTextboxBindings(tb)
    if (!tb.smSizeLevel) tb.smSizeLevel = nearestSizeLevel(tb.fontSize)
    ensureTextboxWidth(canvas, tb)
    clampTextboxToBackground(canvas, tb)
    shrinkToFitBackground(canvas, tb)
    tb.setCoords()
  }

  const setTextboxSize = (tb: SlotTextbox, lv: SizeLevel): void => {
    if (!canvas) return
    tb.smSizeLevel = lv
    tb.set('fontSize', SIZE_LEVELS[lv])
    ensureTextboxWidth(canvas, tb)
    clampTextboxToBackground(canvas, tb)
    shrinkToFitBackground(canvas, tb)
    tb.setCoords()
    canvas.requestRenderAll()
  }

  const inferSlot = (tb: SlotTextbox, all: SlotTextbox[]): TextSlot => {
    if (tb.smTextSlot) return tb.smTextSlot
    if (topBottomCaptions || all.length === 2) {
      const sorted = sortByTop(all)
      return sorted[0] === tb ? 'top' : 'bottom'
    }
    return 'single'
  }

  const applyPresetPreservingTextAndSize = (tb: SlotTextbox, presetId: TextPresetId): void => {
    const text = tb.text || ''
    const lv = tb.smSizeLevel ?? nearestSizeLevel(tb.fontSize)
    tb.smPresetId = presetId
    applyTextPresetToTextbox(tb, TEXT_PRESETS[presetId])
    tb.set('text', text)
    setTextboxSize(tb, lv)
    normalizeTextbox(tb)
  }

  const getTextboxBySlot = (slot: TextSlot): SlotTextbox | null => {
    const all = getAllTextboxes()
    if (all.length === 0) return null

    if (slot === 'single') {
      return sortByTop(all)[all.length - 1] || all[0] || null
    }

    const direct = all.find(tb => tb.smTextSlot === slot)
    if (direct) return direct

    if (all.length >= 2) {
      const sorted = sortByTop(all)
      return slot === 'top' ? sorted[0] : sorted[1]
    }

    return all[0] || null
  }

  const getExplicitlySelectedTextbox = (): SlotTextbox | null => {
    if (!canvas) return null
    const activeObj = canvas.getActiveObject()
    if (activeObj && activeObj.type === 'textbox' && activeObj instanceof fabric.Textbox) {
      return toSlotTextbox(activeObj)
    }
    return null
  }

  const resolveSizeTarget = (): SlotTextbox | null => {
    if (!canvas) return null
    const activeObj = canvas.getActiveObject()
    if (activeObj && activeObj.type === 'textbox' && activeObj instanceof fabric.Textbox) {
      const tb = toSlotTextbox(activeObj)
      normalizeTextbox(tb)
      const all = getAllTextboxes()
      tb.smTextSlot = inferSlot(tb, all)
      return tb
    }
    if (!activeSlot) return null
    const slotTarget = getTextboxBySlot(activeSlot)
    if (!slotTarget) return null
    normalizeTextbox(slotTarget)
    return slotTarget
  }

  const refreshSizeControl = (): void => {
    const target = resolveSizeTarget()
    if (!target) {
      setSizeEnabled(false)
      return
    }
    const lv = target.smSizeLevel ?? nearestSizeLevel(target.fontSize)
    target.smSizeLevel = lv
    setSizeLevel(lv)
    setSizeEnabled(true)
  }

  const enforceCaptionLimit = (): void => {
    if (!canvas) return
    const all = sortByTop(getAllTextboxes())
    if (all.length <= 2) return
    all.slice(2).forEach(tb => canvas.remove(tb))
    canvas.requestRenderAll()
  }

  const createCaption = (
    slot: TextSlot,
    presetId: TextPresetId,
    options: { enterEditing?: boolean; sizeLevel?: SizeLevel } = {}
  ): SlotTextbox | null => {
    if (!canvas) return null
    const lv = options.sizeLevel ?? 'M'
    const tb = toSlotTextbox(createTextboxFromPreset(canvas, presetId, { fontSize: SIZE_LEVELS[lv] }))
    tb.smTextSlot = slot
    tb.smSizeLevel = lv
    tb.smPresetId = presetId
    tb.smBindingsAttached = true
    normalizeTextbox(tb)
    if (slot === 'top') {
      placeTextboxAtRatio(tb, 0.18)
    } else {
      placeTextboxBottomQuarter(canvas, tb)
    }
    if (options.enterEditing) {
      enterEditingWithCaret(tb, canvas)
    } else {
      tb.exitEditing()
      canvas.discardActiveObject()
    }
    canvas.requestRenderAll()
    return tb
  }

  const ensureTopBottomCaptions = (presetId: TextPresetId): { top: SlotTextbox | null; bottom: SlotTextbox | null; createdAny: boolean } => {
    if (!canvas) return { top: null, bottom: null, createdAny: false }
    enforceCaptionLimit()
    const all = sortByTop(getAllTextboxes())
    let createdAny = false

    let top: SlotTextbox | null = null
    let bottom: SlotTextbox | null = null

    if (all.length === 0) {
      top = createCaption('top', presetId, { enterEditing: false })
      bottom = createCaption('bottom', presetId, { enterEditing: false })
      createdAny = true
    } else if (all.length === 1) {
      bottom = all[0]
      normalizeTextbox(bottom)
      bottom.smTextSlot = 'bottom'
      applyPresetPreservingTextAndSize(bottom, presetId)
      placeTextboxBottomQuarter(canvas, bottom)
      top = createCaption('top', presetId, { enterEditing: false })
      createdAny = true
    } else {
      const sorted = sortByTop(all)
      top = sorted[0]
      bottom = sorted[1]
      normalizeTextbox(top)
      normalizeTextbox(bottom)
      top.smTextSlot = 'top'
      bottom.smTextSlot = 'bottom'
      applyPresetPreservingTextAndSize(top, presetId)
      applyPresetPreservingTextAndSize(bottom, presetId)
      placeTextboxAtRatio(top, 0.18)
      placeTextboxBottomQuarter(canvas, bottom)
    }

    if (top && bottom) {
      top.smTextSlot = 'top'
      bottom.smTextSlot = 'bottom'
      canvas.discardActiveObject()
      canvas.requestRenderAll()
    }

    return { top, bottom, createdAny }
  }

  const collapseToSingleCaption = (): SlotTextbox | null => {
    if (!canvas) return null
    enforceCaptionLimit()
    const all = sortByTop(getAllTextboxes())
    if (all.length === 0) return null

    const activeObj = canvas.getActiveObject()
    let keep: SlotTextbox | null = null
    if (activeObj && activeObj.type === 'textbox' && activeObj instanceof fabric.Textbox) {
      keep = toSlotTextbox(activeObj)
    }
    if (!keep) keep = all[all.length - 1]

    all.forEach(tb => {
      if (tb !== keep) canvas.remove(tb)
    })
    keep.smTextSlot = 'single'
    normalizeTextbox(keep)
    canvas.discardActiveObject()
    canvas.requestRenderAll()
    return keep
  }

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
        const tb = toSlotTextbox(obj)
        normalizeTextbox(tb)
        const all = getAllTextboxes()
        const slot = inferSlot(tb, all)
        tb.smTextSlot = slot
        setActiveSlot(slot)
      }
      refreshSizeControl()
    }
    const onCleared = () => {
      refreshSizeControl()
    }
    canvas.on('selection:created', onSel)
    canvas.on('selection:updated', onSel)
    canvas.on('selection:cleared', onCleared)
    return () => {
      canvas.off('selection:created', onSel)
      canvas.off('selection:updated', onSel)
      canvas.off('selection:cleared', onCleared)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canvas, topBottomCaptions, activeSlot])

  // Only create text on first entry when there is no caption yet.
  useEffect(() => {
    if (!canvas || disabled || !active) return
    enforceCaptionLimit()
    const all = getAllTextboxes()
    if (all.length === 0) {
      if (topBottomCaptions) {
        const { bottom } = ensureTopBottomCaptions(selectedPreset)
        if (bottom) {
          setActiveSlot('bottom')
          // Only first text creation enters editing
          enterEditingWithCaret(bottom, canvas)
        }
      } else {
        const tb = createCaption('single', selectedPreset, { enterEditing: true })
        if (tb) setActiveSlot('single')
      }
    } else {
      all.forEach(tb => normalizeTextbox(tb))
      if (!activeSlot) {
        setActiveSlot(topBottomCaptions && all.length === 2 ? 'bottom' : 'single')
      }
      refreshSizeControl()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canvas, disabled, active, topBottomCaptions, selectedPreset, activeSlot])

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
    enforceCaptionLimit()

    const existing = sortByTop(getAllTextboxes())
    if (existing.length === 0) {
      if (topBottomCaptions) {
        const { bottom } = ensureTopBottomCaptions(id)
        if (bottom) {
          setActiveSlot('bottom')
          // First text creation can enter editing
          enterEditingWithCaret(bottom, canvas)
        }
      } else {
        const created = createCaption('single', id, { enterEditing: true })
        if (created) setActiveSlot('single')
      }
      setSelectedPreset(id)
      trackEditorEvent('style_select', {
        style_kind: 'text',
        text_preset: id,
      })
      return
    }

    if (existing.length === 1) {
      const target = existing[0]
      target.smTextSlot = 'single'
      applyPresetPreservingTextAndSize(target, id)
      setActiveSlot('single')
      canvas.discardActiveObject()
      canvas.requestRenderAll()
      refreshSizeControl()
    } else {
      const selected = getExplicitlySelectedTextbox()
      const targets = selected ? [selected] : existing.slice(0, 2)

      targets.forEach(tb => {
        tb.smTextSlot = inferSlot(tb, existing)
        applyPresetPreservingTextAndSize(tb, id)
      })

      if (selected) {
        setActiveSlot(inferSlot(selected, existing))
      } else {
        // When none selected and 2 captions exist, preset applies to both.
        canvas.discardActiveObject()
      }
      canvas.requestRenderAll()
      refreshSizeControl()
    }

    setSelectedPreset(id)
    trackEditorEvent('style_select', {
      style_kind: 'text',
      text_preset: id,
    })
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

      {/* Option: hide/show bubbles */}
      <div className="flex items-center gap-3">
        <Switch
          checked={hideBubbles}
          onCheckedChange={async (ck) => {
            onHideBubblesChange(ck)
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
        <span id={`${idNoBubbles}-label`} className="text-base font-semibold">Hide Bubbles</span>
      </div>

      {/* Option: keep 2 caption slots (top + bottom) */}
      <div className="flex items-center gap-3">
        <Switch
          checked={topBottomCaptions}
          onCheckedChange={(ck) => {
            setTopBottomCaptions(ck)
            if (!canvas || disabled) return
            enforceCaptionLimit()
            if (ck) {
              ensureTopBottomCaptions(selectedPreset)
              setActiveSlot('bottom')
              canvas.discardActiveObject()
            } else {
              const keep = collapseToSingleCaption()
              setActiveSlot(keep ? 'single' : null)
            }
            refreshSizeControl()
          }}
          aria-labelledby={`${idTopBottomCaption}-label`}
          disabled={!canvas || disabled}
        />
        <span id={`${idTopBottomCaption}-label`} className="text-base font-semibold">Top &amp; Bottom Caption</span>
      </div>

      {/* Size controls for selected caption / active slot */}
      <div className={`space-y-2 ${sizeEnabled ? '' : 'opacity-60'}`}>
        <div className="text-sm font-semibold">Caption Size</div>
        <div className="flex items-center gap-5">
          {(['S', 'M', 'L'] as SizeLevel[]).map((lv) => (
            <button
              key={lv}
              type="button"
              disabled={!sizeEnabled || !canvas || disabled}
              onClick={() => {
                const target = resolveSizeTarget()
                if (!target) return
                setTextboxSize(target, lv)
                setSizeLevel(lv)
                const all = getAllTextboxes()
                const slot = inferSlot(target, all)
                target.smTextSlot = slot
                setActiveSlot(slot)
                refreshSizeControl()
              }}
              className={`inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
                sizeLevel === lv ? 'text-white' : 'text-gray-300 hover:text-white'
              } ${(!sizeEnabled || !canvas || disabled) ? 'cursor-not-allowed' : ''}`}
            >
              <span
                aria-hidden
                className={`h-3 w-3 rounded-full border transition-colors ${
                  sizeLevel === lv ? 'bg-primary border-primary' : 'border-gray-500 bg-transparent'
                }`}
              />
              <span>{lv}</span>
            </button>
          ))}
        </div>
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
              trackEditorEvent('download_png', { source: 'text_panel', ...exampleTrackingParams })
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

        <TemplateExportActions canvas={canvas} disabled={disabled} />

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
                trackEditorEvent('copy_png', { source: 'text_panel', ...exampleTrackingParams })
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
