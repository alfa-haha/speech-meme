'use client'

import { Suspense, useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import {
  ClipboardPaste,
  Eraser,
  Pause,
  PenLine,
  Play,
  Plus,
  Redo2,
  Share2,
  SlidersHorizontal,
  Sparkles,
  Type,
  Undo2,
  Upload,
  X,
  Zap,
} from 'lucide-react'
import ShareModal from '@/components/ui/ShareModal'
import { useToastActions } from '@/components/ui/Toast'
import {
  detectPlatformFeatures,
  PLATFORM_FALLBACK_SNAPSHOT,
  type PlatformDetectionSnapshot,
} from '@/lib/compat/featureDetection'
import { getExampleTemplate } from '@/lib/content/examples'
import { trackEditorEvent } from '@/lib/metrics/events'
import { exampleTemplateToPreset } from '@/lib/presets/pagePresets'
import {
  buildCanonicalShareUrl,
  canUseNativeUrlShare,
  getSharePageTitle,
  triggerNativeUrlShare,
} from '@/lib/share/shareUrl'
import { createInitialStudioState, studioReducer } from '@/lib/studio/reducer'
import {
  MAX_BUBBLES,
  type BubbleStyleId,
  type EditorMode,
  type PagePresetConfig,
} from '@/lib/studio/types'
import { loadImageElement } from '@/lib/studio/export'
import { decodeGifArrayBuffer } from '@/lib/studio/gifPipeline'
import StudioCanvas from './StudioCanvas'
import StudioControls from './StudioControls'
import StudioDropzone from './StudioDropzone'
import StudioExportBar from './StudioExportBar'

const HOME_MODE_STORAGE_KEY = 'speechmeme-home-mode'

interface BubbleStudioProps {
  preset: PagePresetConfig
  dropzoneHint?: string
}

function ExampleParamSync({
  onLoadPreset,
}: {
  onLoadPreset: (preset: PagePresetConfig) => void
}) {
  const searchParams = useSearchParams()
  const exampleId = searchParams?.get('example_id') ?? null
  const appliedRef = useRef<string | null>(null)

  useEffect(() => {
    if (!exampleId || appliedRef.current === exampleId) return
    const example = getExampleTemplate(exampleId)
    if (example) {
      appliedRef.current = exampleId
      onLoadPreset(exampleTemplateToPreset(example))
    }
  }, [exampleId, onLoadPreset])

  return null
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Failed to read image file'))
    reader.readAsDataURL(file)
  })
}

export default function BubbleStudio({ preset, dropzoneHint }: BubbleStudioProps) {
  const [history, dispatch] = useReducer(studioReducer, preset, createInitialStudioState)
  const [activePresetSlug, setActivePresetSlug] = useState(preset.slug)
  const [mobileTab, setMobileTab] = useState<'style' | 'text' | 'more'>('style')
  const [platform, setPlatform] = useState<PlatformDetectionSnapshot>(PLATFORM_FALLBACK_SNAPSHOT)
  const [shareOpen, setShareOpen] = useState(false)
  const [shareTitle, setShareTitle] = useState('SpeechMeme — Speech Bubble Meme Generator')
  const pathname = usePathname()
  const shareUrl = buildCanonicalShareUrl(pathname)
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const { error } = useToastActions()

  useEffect(() => {
    setPlatform(detectPlatformFeatures())
  }, [])

  const state = history.present
  const isEmpty = state.media.kind === 'empty'
  const selectedBubble =
    state.bubbles.find((b) => b.id === state.selectedBubbleId) ?? null

  // Restore personal mode preference ONLY on home page (and never when ?example_id= is set)
  useEffect(() => {
    if (preset.slug !== 'home') return
    try {
      const params = new URLSearchParams(window.location.search)
      if (params.get('example_id')) return
      const saved = window.localStorage.getItem(HOME_MODE_STORAGE_KEY)
      if (
        (saved === 'discord-cutout' || saved === 'free-bubbles') &&
        saved !== preset.defaultMode
      ) {
        dispatch({ type: 'SET_MODE', mode: saved })
      }
    } catch {
      // Ignore storage errors (private browsing / restricted storage)
    }
  }, [preset.slug, preset.defaultMode])

  // Hydrate preset animated GIFs when an example preset or template loads one
  const imageSrcToHydrate =
    state.media.kind === 'image' && state.media.src.endsWith('.gif')
      ? state.media.src
      : null

  useEffect(() => {
    if (!imageSrcToHydrate) return
    let cancelled = false

    const hydrateGif = async () => {
      try {
        const res = await fetch(imageSrcToHydrate)
        if (!res.ok) return
        const buffer = await res.arrayBuffer()
        const decoded = decodeGifArrayBuffer(buffer)
        if (cancelled || decoded.frames.length <= 1) return
        dispatch({
          type: 'SET_MEDIA',
          commitHistory: false,
          media: {
            kind: 'gif',
            src: imageSrcToHydrate,
            width: decoded.width,
            height: decoded.height,
            frames: decoded.frames,
            playing: true,
            currentFrameIndex: 0,
          },
        })
      } catch {
        // Fallback silently to static first-frame preview if fetch unavailable
      }
    }

    void hydrateGif()
    return () => {
      cancelled = true
    }
  }, [imageSrcToHydrate])

  // Real-time animated GIF playback loop
  const isGifPlaying = state.media.kind === 'gif' && state.media.playing
  const currentGifDelay =
    state.media.kind === 'gif'
      ? (state.media.frames[state.media.currentFrameIndex]?.delayMs ?? 100)
      : 100
  const currentGifIndex =
    state.media.kind === 'gif' ? state.media.currentFrameIndex : 0

  useEffect(() => {
    if (!isGifPlaying) return
    const timer = window.setTimeout(() => {
      dispatch({ type: 'SET_GIF_FRAME_INDEX', index: currentGifIndex + 1 })
    }, Math.max(25, currentGifDelay))
    return () => window.clearTimeout(timer)
  }, [isGifPlaying, currentGifDelay, currentGifIndex])

  useEffect(() => {
    trackEditorEvent('editor_view', { preset_slug: preset.slug })
  }, [preset.slug])

  const handleLoadImageFile = useCallback(
    async (file: File, source: 'click' | 'drop' | 'paste') => {
      const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
      if (!allowed.includes(file.type)) {
        error('Please upload a JPG, PNG, WEBP, or GIF image.')
        return
      }
      if (file.size > 15 * 1024 * 1024) {
        error('Image is too large. Please keep uploads under 15MB.')
        return
      }

      try {
        if (file.type === 'image/gif') {
          const buffer = await file.arrayBuffer()
          const decoded = decodeGifArrayBuffer(buffer)
          if (decoded.frames.length > 1) {
            dispatch({
              type: 'SET_MEDIA',
              media: {
                kind: 'gif',
                src: decoded.frames[0]?.previewUrl ?? '',
                width: decoded.width,
                height: decoded.height,
                frames: decoded.frames,
                playing: true,
                currentFrameIndex: 0,
                fileName: file.name,
              },
            })
            trackEditorEvent('upload_media', {
              media_kind: 'gif',
              source,
            })
            return
          }
        }

        const dataUrl = await readFileAsDataUrl(file)
        const img = await loadImageElement(dataUrl)
        dispatch({
          type: 'SET_MEDIA',
          media: {
            kind: 'image',
            src: dataUrl,
            width: img.naturalWidth || 800,
            height: img.naturalHeight || 600,
            fileName: file.name,
          },
        })
        trackEditorEvent('upload_media', {
          media_kind: file.type === 'image/gif' ? 'gif' : 'image',
          source,
        })
      } catch {
        error('Could not load this image file.')
      }
    },
    [error],
  )

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const active = document.activeElement
      if (
        active &&
        (active.tagName === 'TEXTAREA' || active.tagName === 'INPUT')
      ) {
        return
      }
      const items = e.clipboardData?.items
      if (!items) return
      for (const item of Array.from(items)) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile()
          if (file) {
            e.preventDefault()
            void handleLoadImageFile(file, 'paste')
          }
          break
        }
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      const active = document.activeElement
      const isTyping =
        active && (active.tagName === 'TEXTAREA' || active.tagName === 'INPUT')
      if (isTyping || state.mode !== 'free-bubbles') return

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault()
        dispatch({ type: e.shiftKey ? 'REDO' : 'UNDO' })
      } else if (
        (e.key === 'Delete' || e.key === 'Backspace') &&
        state.selectedBubbleId
      ) {
        e.preventDefault()
        dispatch({ type: 'DELETE_BUBBLE', id: state.selectedBubbleId })
      }
    }

    window.addEventListener('paste', handlePaste)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('paste', handlePaste)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [handleLoadImageFile, state.mode, state.selectedBubbleId])

  const handleLoadPreset = useCallback((nextPreset: PagePresetConfig) => {
    setActivePresetSlug(nextPreset.slug)
    dispatch({ type: 'INIT_PRESET', preset: nextPreset })
  }, [])

  const handleSwitchMode = (nextMode: EditorMode) => {
    dispatch({ type: 'SET_MODE', mode: nextMode })
    trackEditorEvent('mode_switch', { mode: nextMode })
    if (preset.slug === 'home') {
      try {
        window.localStorage.setItem(HOME_MODE_STORAGE_KEY, nextMode)
      } catch {
        // Ignore storage errors
      }
    }
  }

  const handleStartBlankCanvas = () => {
    dispatch({
      type: 'SET_MEDIA',
      media: { kind: 'transparent', width: 800, height: 600 },
    })
  }

  const handleSelectDefaultStyle = (style: BubbleStyleId) => {
    dispatch({ type: 'SET_DEFAULT_BUBBLE_STYLE', style })
  }

  const handleAddBubble = () => {
    if (state.mode !== 'free-bubbles') return
    if (state.bubbles.length >= MAX_BUBBLES) {
      error(`Up to ${MAX_BUBBLES} bubbles per image are supported.`)
      return
    }
    dispatch({ type: 'ADD_BUBBLE' })
    trackEditorEvent('add_bubble', {
      bubble_count: state.bubbles.length + 1,
      style: 'classic',
    })
  }

  return (
    <div
      id="bubble-studio"
      className="rounded-3xl border-2 border-[var(--border-subtle)] bg-[var(--bg-tray)] shadow-[var(--shadow-card)] overflow-hidden arcade-halftone-aura"
    >
      <Suspense fallback={null}>
        <ExampleParamSync onLoadPreset={handleLoadPreset} />
      </Suspense>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0]
          if (file) {
            void handleLoadImageFile(file, 'click')
          }
          e.target.value = ''
        }}
      />

      {/* Zone 3A: Top Studio Bar (Dual-Mode Toggle + Hard-Isolated Mode Actions) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-tray)] px-3.5 py-2.5">
        <div
          className="flex flex-wrap items-center gap-1 rounded-xl bg-[var(--bg-pill)] p-1 text-xs"
          role="group"
          aria-label="Studio Mode"
        >
          <button
            type="button"
            aria-pressed={state.mode === 'discord-cutout'}
            onClick={() => handleSwitchMode('discord-cutout')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition-all cursor-pointer ${
              state.mode === 'discord-cutout'
                ? 'bg-[var(--accent-discord)] text-white border-2 border-[#0B0C10] shadow-[0_2px_0_#0B0C10] font-display font-extrabold'
                : 'border-2 border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]/60 font-bold'
            }`}
          >
            <Zap className="h-3.5 w-3.5 shrink-0" />
            <span>Discord Cutout</span>
            <span
              className={`hidden sm:inline rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                state.mode === 'discord-cutout'
                  ? 'bg-white/20 text-white'
                  : 'bg-[var(--bg-card)] text-[var(--text-muted)]'
              }`}
            >
              Edge GIF
            </span>
          </button>

          <button
            type="button"
            aria-pressed={state.mode === 'free-bubbles'}
            onClick={() => handleSwitchMode('free-bubbles')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 transition-all cursor-pointer ${
              state.mode === 'free-bubbles'
                ? 'bg-[var(--cta-lime)] text-[#0B0C10] border-2 border-[#0B0C10] shadow-[0_2px_0_#0B0C10] font-display font-extrabold'
                : 'border-2 border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]/60 font-bold'
            }`}
          >
            <PenLine className="h-3.5 w-3.5 shrink-0" />
            <span>Bubbles &amp; Text</span>
            <span
              className={`hidden sm:inline rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                state.mode === 'free-bubbles'
                  ? 'bg-[#0B0C10]/12 text-[#0B0C10]'
                  : 'bg-[var(--bg-card)] text-[var(--text-muted)]'
              }`}
            >
              Editable
            </span>
          </button>
        </div>

        {/* Right Zone 3A actions: strictly empty in Dropzone state, strictly isolated per mode when loaded */}
        {!isEmpty ? (
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            {state.mode === 'free-bubbles' ? (
              <>
                <button
                  type="button"
                  onClick={handleAddBubble}
                  className="inline-flex items-center gap-1 rounded-lg bg-white text-[#0B0C10] border-2 border-[#0B0C10] shadow-[0_2px_0_#0B0C10] px-2.5 py-1 font-display font-extrabold hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none transition-transform cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Bubble
                </button>

                <button
                  type="button"
                  onClick={() => dispatch({ type: 'UNDO' })}
                  disabled={history.past.length === 0}
                  aria-label="Undo"
                  title="Undo (Ctrl+Z)"
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--stage-ring)] disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <Undo2 className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => dispatch({ type: 'REDO' })}
                  disabled={history.future.length === 0}
                  aria-label="Redo"
                  title="Redo (Ctrl+Shift+Z)"
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1.5 text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--stage-ring)] disabled:opacity-35 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <Redo2 className="h-3.5 w-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--stage-ring)] transition-colors cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Change Image
                </button>

                <button
                  type="button"
                  onClick={() => dispatch({ type: 'CLEAR_MEDIA' })}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--stage-ring)] transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--stage-ring)] transition-colors cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Change Image
                </button>

                <button
                  type="button"
                  onClick={() => dispatch({ type: 'CLEAR_MEDIA' })}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--stage-ring)] transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                  Clear
                </button>
              </>
            )}
          </div>
        ) : null}
      </div>

      {/* Zone 3B: Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px]">
        {/* Left Stage: Pure Dropzone when empty, live canvas when loaded */}
        <div className="flex flex-col justify-between bg-[var(--bg-tray)] p-3 sm:p-4">
          {isEmpty ? (
            <StudioDropzone
              mode={state.mode}
              defaultBubbleStyle={state.defaultBubbleStyle}
              cutout={state.cutout}
              primaryExport={preset.primaryExport}
              presetSlug={activePresetSlug}
              presetHint={dropzoneHint}
              onClickTriggerUpload={() => fileInputRef.current?.click()}
              onFileDrop={(file) => void handleLoadImageFile(file, 'drop')}
              onStartBlankCanvas={
                state.mode === 'free-bubbles' ? handleStartBlankCanvas : undefined
              }
            />
          ) : (
            <>
              <div
                className="flex min-h-[260px] lg:min-h-[435px] items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-2.5 sm:p-3.5"
                style={{
                  backgroundImage:
                    'radial-gradient(var(--halftone-dot) 1.25px, transparent 1.25px)',
                  backgroundSize: '18px 18px',
                }}
              >
                <StudioCanvas
                  state={state}
                  dispatch={dispatch}
                  onFileDrop={(file) => void handleLoadImageFile(file, 'drop')}
                />
              </div>

              {state.media.kind === 'gif' ? (
                <div className="mt-2.5 flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        dispatch({
                          type: 'SET_GIF_PLAYING',
                          playing: !isGifPlaying,
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-discord)] px-2.5 py-1 font-bold text-white hover:opacity-90 cursor-pointer"
                    >
                      {isGifPlaying ? (
                        <>
                          <Pause className="h-3 w-3" /> Pause
                        </>
                      ) : (
                        <>
                          <Play className="h-3 w-3" /> Play
                        </>
                      )}
                    </button>
                    <span className="text-[11px] text-[var(--text-secondary)]">
                      {state.media.frames.length} frames · Auto-optimized (≤480px, ≤15fps)
                    </span>
                  </div>
                  <span className="rounded-md bg-[var(--bg-pill)] px-2 py-0.5 text-[11px] font-mono font-bold tabular-nums text-[var(--text-primary)]">
                    Frame {state.media.currentFrameIndex + 1}/{state.media.frames.length}
                  </span>
                </div>
              ) : null}

              {/* Mode-isolated canvas footer strip */}
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                {state.mode === 'discord-cutout' ? (
                  <span className="inline-flex items-center gap-1.5">
                    <ClipboardPaste className="h-3.5 w-3.5 text-[var(--text-primary)] shrink-0" />
                    <span>
                      Tip: Paste <kbd className="kbd-keycap">Ctrl+V</kbd> or drop another image anytime to swap
                    </span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5">
                    <ClipboardPaste className="h-3.5 w-3.5 text-[var(--text-primary)] shrink-0" />
                    <span>
                      Drag &amp; drop or <kbd className="kbd-keycap">Ctrl+V</kbd> to paste image · Double-click bubble to type
                    </span>
                  </span>
                )}

                <div className="flex items-center gap-1.5">
                  {state.mode === 'free-bubbles' ? (
                    <button
                      type="button"
                      onClick={() =>
                        dispatch({
                          type: 'SET_MEDIA',
                          media: { kind: 'transparent', width: 800, height: 600 },
                        })
                      }
                      className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 transition-colors cursor-pointer ${
                        state.media.kind === 'transparent'
                          ? 'border-[#0B0C10] bg-[var(--cta-lime)] text-[#0B0C10] font-bold shadow-[0_2px_0_#0B0C10]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--stage-ring)] font-medium'
                      }`}
                    >
                      <Eraser className="h-3 w-3" />
                      Transparent BG
                    </button>
                  ) : null}

                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-expanded={shareOpen}
                    onClick={async () => {
                      const title = getSharePageTitle()
                      setShareTitle(title)
                      if (platform.isMobile && canUseNativeUrlShare()) {
                        trackEditorEvent('share_open', {
                          surface: 'editor',
                          method: 'native',
                          mode: state.mode,
                          preset_slug: activePresetSlug,
                        })
                        const outcome = await triggerNativeUrlShare({ url: shareUrl, title })
                        if (outcome === 'shared') {
                          trackEditorEvent('share_action', {
                            channel: 'native',
                            surface: 'editor',
                            mode: state.mode,
                            preset_slug: activePresetSlug,
                          })
                          return
                        }
                        if (outcome === 'aborted') return
                      }
                      trackEditorEvent('share_open', {
                        surface: 'editor',
                        method: 'modal',
                        mode: state.mode,
                        preset_slug: activePresetSlug,
                      })
                      setShareOpen(true)
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-1 font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--stage-ring)] transition-colors cursor-pointer"
                  >
                    <Share2 className="h-3 w-3" />
                    Share this tool
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Right Controls & Sticky Export Panel (no preview card) */}
        <div className="flex flex-col justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 lg:border-l lg:border-t-0">
          {/* Mobile 3-tab switcher (only when free-bubbles has active canvas) */}
          {state.mode === 'free-bubbles' && !isEmpty ? (
            <div className="mb-3 grid grid-cols-3 gap-1.5 lg:hidden">
              {(
                [
                  { id: 'style', label: 'Style', icon: Sparkles },
                  { id: 'text', label: 'Text', icon: Type },
                  { id: 'more', label: 'More', icon: SlidersHorizontal },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setMobileTab(tab.id)}
                    className={`inline-flex items-center justify-center gap-1 rounded-lg border py-1.5 text-xs transition-colors cursor-pointer ${
                      mobileTab === tab.id
                        ? 'border-[#0B0C10] bg-[var(--cta-lime)] text-[#0B0C10] font-bold shadow-[0_2px_0_#0B0C10]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-tray)] text-[var(--text-secondary)] font-semibold'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {tab.label}
                  </button>
                )
              })}
            </div>
          ) : null}

          <div className="hidden lg:block">
            <StudioControls
              mode={state.mode}
              selectedBubble={selectedBubble}
              cutout={state.cutout}
              dispatch={dispatch}
              isEmpty={isEmpty}
              defaultBubbleStyle={state.defaultBubbleStyle}
              onSelectDefaultStyle={handleSelectDefaultStyle}
            />
          </div>

          <div className="lg:hidden">
            <StudioControls
              mode={state.mode}
              selectedBubble={selectedBubble}
              cutout={state.cutout}
              dispatch={dispatch}
              mobileTab={state.mode === 'free-bubbles' && isEmpty ? 'style' : mobileTab}
              isEmpty={isEmpty}
              defaultBubbleStyle={state.defaultBubbleStyle}
              onSelectDefaultStyle={handleSelectDefaultStyle}
            />
          </div>

          <div className="mt-4">
            <StudioExportBar
              state={state}
              presetSlug={activePresetSlug}
              primaryExport={preset.primaryExport}
            />
          </div>
        </div>
      </div>
      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        url={shareUrl}
        title={shareTitle}
        surface="editor"
        mode={state.mode}
        presetSlug={activePresetSlug}
      />
    </div>
  )
}
