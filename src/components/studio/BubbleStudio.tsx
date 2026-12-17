'use client'

import { Suspense, useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import {
  ClipboardPaste,
  Eraser,
  Moon,
  Pause,
  Play,
  Plus,
  Redo2,
  Scissors,
  SlidersHorizontal,
  Sparkles,
  Type,
  Undo2,
  Upload,
} from 'lucide-react'
import { useToastActions } from '@/components/ui/Toast'
import { getExampleTemplate } from '@/lib/content/examples'
import { trackEditorEvent } from '@/lib/metrics/events'
import { exampleTemplateToPreset, QUICK_START_PRESETS } from '@/lib/presets/pagePresets'
import { createInitialStudioState, studioReducer } from '@/lib/studio/reducer'
import { MAX_BUBBLES, type PagePresetConfig } from '@/lib/studio/types'
import { loadImageElement } from '@/lib/studio/export'
import { decodeGifArrayBuffer } from '@/lib/studio/gifPipeline'
import StudioCanvas from './StudioCanvas'
import StudioControls from './StudioControls'
import StudioExportBar from './StudioExportBar'

interface BubbleStudioProps {
  preset: PagePresetConfig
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

export default function BubbleStudio({ preset }: BubbleStudioProps) {
  const [history, dispatch] = useReducer(studioReducer, preset, createInitialStudioState)
  const [activePresetSlug, setActivePresetSlug] = useState(preset.slug)
  const [mobileTab, setMobileTab] = useState<'style' | 'text' | 'more'>('style')
  const fileInputRef = useRef<HTMLInputElement | null>(null)
  const { error } = useToastActions()

  const state = history.present
  const selectedBubble =
    state.bubbles.find((b) => b.id === state.selectedBubbleId) ?? null

  // Hydrate preset animated GIFs on initial load / Quick Start selection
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
      if (isTyping) return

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
  }, [handleLoadImageFile, state.selectedBubbleId])

  const handleLoadPreset = useCallback((nextPreset: PagePresetConfig) => {
    setActivePresetSlug(nextPreset.slug)
    dispatch({ type: 'INIT_PRESET', preset: nextPreset })
  }, [])

  const handleAddBubble = () => {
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
      className="rounded-2xl border border-white/10 bg-[#181926]/95 shadow-2xl overflow-hidden"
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

      {/* Zone 3A: Top Studio Bar (48px) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#202235] px-3 py-2">
        <div className="flex items-center gap-1 rounded-lg bg-black/30 p-0.5 text-xs">
          <button
            type="button"
            onClick={() => {
              dispatch({ type: 'SET_MODE', mode: 'free-bubbles' })
              trackEditorEvent('mode_switch', { mode: 'free-bubbles' })
            }}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-medium transition-colors ${
              state.mode === 'free-bubbles'
                ? 'bg-primary text-white shadow'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Bubbles &amp; Text
          </button>
          <button
            type="button"
            onClick={() => {
              dispatch({ type: 'SET_MODE', mode: 'discord-cutout' })
              trackEditorEvent('mode_switch', { mode: 'discord-cutout' })
            }}
            className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 font-medium transition-colors ${
              state.mode === 'discord-cutout'
                ? 'bg-primary text-white shadow'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            <Scissors className="h-3.5 w-3.5" />
            Discord Cutout
          </button>
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          <button
            type="button"
            onClick={handleAddBubble}
            className="inline-flex items-center gap-1 rounded-lg border border-primary/40 bg-primary/15 px-2.5 py-1.5 font-medium text-primary hover:bg-primary/25"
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
            className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-gray-200 hover:bg-white/10 disabled:opacity-35"
          >
            <Undo2 className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => dispatch({ type: 'REDO' })}
            disabled={history.future.length === 0}
            aria-label="Redo"
            title="Redo (Ctrl+Shift+Z)"
            className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-gray-200 hover:bg-white/10 disabled:opacity-35"
          >
            <Redo2 className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-medium text-gray-200 hover:bg-white/10"
          >
            <Upload className="h-3.5 w-3.5" />
            Upload
          </button>

          <button
            type="button"
            onClick={() => dispatch({ type: 'TOGGLE_DISCORD_PREVIEW' })}
            className={`hidden sm:inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-medium transition-colors ${
              state.discordPreview
                ? 'border-primary bg-primary/20 text-white'
                : 'border-white/10 bg-white/5 text-gray-200 hover:bg-white/10'
            }`}
          >
            <Moon className="h-3.5 w-3.5" />
            Discord Preview
          </button>
        </div>
      </div>

      {/* Zone 3B: Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px]">
        {/* Canvas Stage */}
        <div className="flex flex-col justify-between bg-[#141522] p-3">
          <div className="flex min-h-[260px] lg:min-h-[435px] items-center justify-center">
            <StudioCanvas
              state={state}
              dispatch={dispatch}
              onFileDrop={(file) => void handleLoadImageFile(file, 'drop')}
            />
          </div>

          {/* Canvas footer utility strip */}
          {state.media.kind === 'gif' ? (
            <div className="mt-2 flex items-center justify-between rounded-lg border border-primary/25 bg-primary/10 px-2.5 py-1 text-xs text-gray-200">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: 'SET_GIF_PLAYING',
                      playing: !isGifPlaying,
                    })
                  }
                  className="inline-flex items-center gap-1 rounded bg-primary/25 px-2 py-0.5 font-medium text-white hover:bg-primary/40"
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
                <span className="text-[11px] text-gray-300">
                  {state.media.frames.length} frames · Auto-optimized (≤480px, ≤15fps)
                </span>
              </div>
              <span className="text-[11px] tabular-nums text-primary font-medium">
                Frame {state.media.currentFrameIndex + 1}/{state.media.frames.length}
              </span>
            </div>
          ) : null}

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-400">
            <span className="inline-flex items-center gap-1.5">
              <ClipboardPaste className="h-3.5 w-3.5 text-primary" />
              Drag &amp; drop or Ctrl+V to paste image · Double-click bubble to type
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex sm:hidden items-center gap-1 rounded border border-white/10 bg-white/5 px-2 py-1 text-gray-200"
              >
                <Upload className="h-3 w-3" />
                Upload
              </button>
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'SET_MEDIA',
                    media: { kind: 'transparent', width: 800, height: 600 },
                  })
                }
                className={`inline-flex items-center gap-1 rounded border px-2 py-1 transition-colors ${
                  state.media.kind === 'transparent'
                    ? 'border-primary bg-primary/20 text-white'
                    : 'border-white/10 bg-white/5 text-gray-200 hover:border-white/25'
                }`}
              >
                <Eraser className="h-3 w-3" />
                Transparent BG
              </button>
              <button
                type="button"
                onClick={() => dispatch({ type: 'TOGGLE_DISCORD_PREVIEW' })}
                className={`inline-flex sm:hidden items-center gap-1 rounded border px-2 py-1 ${
                  state.discordPreview
                    ? 'border-primary bg-primary/20 text-white'
                    : 'border-white/10 bg-white/5 text-gray-200'
                }`}
              >
                <Moon className="h-3 w-3" />
                Preview
              </button>
            </div>
          </div>
        </div>

        {/* Right Controls & Sticky Export Panel */}
        <div className="flex flex-col justify-between border-t border-white/10 bg-[#1e2032] p-3.5 lg:border-l lg:border-t-0">
          {/* Mobile 3-tab switcher */}
          {state.mode === 'free-bubbles' ? (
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
                    className={`inline-flex items-center justify-center gap-1 rounded-lg border py-1.5 text-xs font-medium ${
                      mobileTab === tab.id
                        ? 'border-primary bg-primary/20 text-white'
                        : 'border-white/10 bg-white/5 text-gray-300'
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
            />
          </div>

          <div className="lg:hidden">
            <StudioControls
              mode={state.mode}
              selectedBubble={selectedBubble}
              cutout={state.cutout}
              dispatch={dispatch}
              mobileTab={mobileTab}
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

      {/* Zone 3C: Quick Start Bar (zero page reload, pure state switch) */}
      <div className="flex items-center gap-2 overflow-x-auto border-t border-white/10 bg-[#1c1d2e] px-3 py-2 text-xs">
        <span className="shrink-0 font-semibold text-gray-400">Quick Start:</span>
        {QUICK_START_PRESETS.map((item) => {
          const isCurrent = activePresetSlug === item.preset.slug
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLoadPreset(item.preset)}
              className={`shrink-0 rounded-full border px-2.5 py-1 font-medium transition-colors ${
                isCurrent
                  ? 'border-primary bg-primary/20 text-white'
                  : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/25 hover:text-white'
              }`}
            >
              {item.emoji} {item.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
