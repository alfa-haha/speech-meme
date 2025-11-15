'use client'

import { useEffect, useMemo, useState } from 'react'
import * as fabric from 'fabric'
import { Download, Copy, RefreshCw } from 'lucide-react'
import { getTextSettings } from '@/lib/store/settings'
import { applyTextPresetToTextbox, createTextboxFromPreset, TEXT_PRESETS, type TextPresetId } from '@/lib/presets'
import { getTextboxesFromCanvas } from '@/lib/fabric/text'
import { attachTextboxConstraints, ensureTextboxWidth, placeTextboxBottomQuarter } from '@/lib/fabric/textBounds'
import { attachTextboxControls, attachTextboxClickToEdit } from '@/lib/fabric/textControls'

import { useToastActions } from '@/components/ui/Toast'
import { detectPlatformFeatures, PLATFORM_FALLBACK_SNAPSHOT, type PlatformDetectionSnapshot } from '@/lib/compat/featureDetection'
import { exportPNG, downloadImage } from '@/lib/fabric/export'
import { MAX_EXPORT_PX } from '@/lib/config/export'
import { copyPNG, getCopyLimitations } from '@/lib/fabric/clipboard'

interface TextPanelProps {
  canvas: fabric.Canvas | null
  disabled?: boolean
  onCreateAnother?: () => void
}

type PresetPreview = { id: TextPresetId; label: string; dataUrl: string | null }

export default function TextPanel({ canvas, disabled = false, onCreateAnother }: TextPanelProps) {
  const [selectedPreset, setSelectedPreset] = useState<TextPresetId>('memeClassic')
  const [previews, setPreviews] = useState<Record<TextPresetId, string | null>>({
    memeClassic: null,
    cleanDialogue: null,
    animeSubtitle: null,
    funnyCartoon: null,
    boldEmphasis: null
  })
  const [platform, setPlatform] = useState<PlatformDetectionSnapshot>(PLATFORM_FALLBACK_SNAPSHOT)
  const [busy, setBusy] = useState<'copy' | 'download' | null>(null)
  const { error: showError, success } = useToastActions()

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

  // Auto add Preset A when opening Text tab and there is no text yet
  useEffect(() => {
    if (!canvas || disabled) return
    const all = getTextboxesFromCanvas(canvas)
    if (all.length === 0) {
      const tb = createTextboxFromPreset(canvas, 'memeClassic')
      attachTextboxConstraints(canvas, tb)
      attachTextboxControls(canvas, tb)
      attachTextboxClickToEdit(tb)
      setSelectedPreset('memeClassic')
    }
  }, [canvas, disabled])

  // Build previews offscreen using Fabric
  useEffect(() => {
    let mounted = true
    async function buildPreviews() {
      const entries = Object.entries(TEXT_PRESETS) as Array<[TextPresetId, typeof TEXT_PRESETS[TextPresetId]]>
      const next: Record<TextPresetId, string> = {} as Record<TextPresetId, string>
      for (const [id, preset] of entries) {
        const W = 260
        const H = 120
        const canvasEl = document.createElement('canvas')
        canvasEl.width = W
        canvasEl.height = H
        const sc = new fabric.StaticCanvas(canvasEl, { backgroundColor: '#ffffff' })
        const tb = new fabric.Textbox(preset.defaultText, {
          left: W / 2,
          top: H / 2,
          width: Math.round(W * 0.8),
          fontSize: 24,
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
    const active = canvas.getActiveObject()
    if (active && active.type === 'textbox' && active instanceof fabric.Textbox) {
      // Apply style to existing selection; keep position
      applyTextPresetToTextbox(active, preset)
      ensureTextboxWidth(canvas, active)
      attachTextboxConstraints(canvas, active)
      attachTextboxControls(canvas, active)
      attachTextboxClickToEdit(active)
    } else {
      // Create new textbox placed at bottom quarter
      const tb = createTextboxFromPreset(canvas, id)
      attachTextboxConstraints(canvas, tb)
      attachTextboxControls(canvas, tb)
      attachTextboxClickToEdit(tb)
      // Center at bottom quarter explicitly in case width changed
      placeTextboxBottomQuarter(canvas, tb)
    }
    setSelectedPreset(id)
  }

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold mb-2">Text Presets</h3>

      {/* WYSIWYG preset previews */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {presetList.map((p) => {
          const isSelected = selectedPreset === p.id
          return (
            <button
              key={p.id}
              onClick={() => applyOrCreate(p.id)}
              disabled={disabled || !canvas}
              className={`relative rounded-lg border transition-shadow overflow-hidden text-left ${
                disabled || !canvas ? 'opacity-60 cursor-not-allowed' : 'hover:shadow-md'
              } ${
                isSelected
                  ? 'bg-[rgba(108,99,255,0.04)] ring-2 ring-[var(--primary-color)] ring-offset-2 ring-offset-white'
                  : 'bg-white'
              }`}
              style={{ height: 120 }}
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
            </button>
          )
        })}
      </div>

      <div className="text-xs text-gray-text">Drag to reposition, scale to resize. Text stays within the image area.</div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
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
          className={`btn-primary flex-1 sm:flex-none ${(!canvas || disabled) ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {busy === 'download' ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
          Download
        </button>

        {/* Copy (desktop only) */}
        {platform.canClipboardPNG && !platform.isMobile && (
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
              } catch (e) {
                showError('Failed to copy image. Use Download instead.')
                console.error(e)
              } finally {
                setBusy(null)
              }
            }}
            disabled={!canvas || disabled || busy === 'copy'}
            className={`btn-secondary ${(!canvas || disabled) ? 'opacity-50 cursor-not-allowed' : ''}`}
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
