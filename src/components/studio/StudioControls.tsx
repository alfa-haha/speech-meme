'use client'

import {
  BUBBLE_STYLES,
  BUBBLE_THEMES,
  FONT_STACKS,
  type BubbleFontId,
  type BubbleItem,
  type BubbleStyleId,
  type CutoutConfig,
  type EditorMode,
  type StrokeWeight,
} from '@/lib/studio/types'
import type { StudioAction } from '@/lib/studio/reducer'
import { trackEditorEvent } from '@/lib/metrics/events'

interface StudioControlsProps {
  mode: EditorMode
  selectedBubble: BubbleItem | null
  cutout: CutoutConfig
  dispatch: React.Dispatch<StudioAction>
  mobileTab?: 'style' | 'text' | 'more'
}

function MiniBubbleIcon({ styleId }: { styleId: BubbleStyleId }) {
  if (styleId === 'thought') {
    return (
      <svg viewBox="0 0 36 28" className="h-6 w-8">
        <path
          d="M 8 16 C 5 16 4 12 7 10 C 7 6 12 4 16 6 C 20 3 26 5 27 9 C 31 10 31 15 27 17 C 27 20 22 21 18 19 C 14 21 9 19 8 16 Z"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle cx="13" cy="23" r="1.8" fill="currentColor" />
        <circle cx="10" cy="26" r="1.1" fill="currentColor" />
      </svg>
    )
  }
  if (styleId === 'shout') {
    return (
      <svg viewBox="0 0 36 28" className="h-6 w-8">
        <polygon
          points="18,2 22,8 30,5 27,12 34,16 26,19 29,25 21,21 15,26 14,20 5,22 9,15 3,10 11,9 10,3 16,7"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  if (styleId === 'manga') {
    return (
      <svg viewBox="0 0 36 28" className="h-6 w-8">
        <path
          d="M 5 5 H 31 V 20 H 19 L 13 26 L 14 20 H 5 Z"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="miter"
        />
      </svg>
    )
  }
  if (styleId === 'whisper') {
    return (
      <svg viewBox="0 0 36 28" className="h-6 w-8">
        <path
          d="M 8 5 H 28 Q 32 5 32 9 V 16 Q 32 20 28 20 H 18 L 13 25 L 14 20 H 8 Q 4 20 4 16 V 9 Q 4 5 8 5 Z"
          fill="currentColor"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeDasharray="3 2"
        />
      </svg>
    )
  }
  if (styleId === 'pixel') {
    return (
      <svg viewBox="0 0 36 28" className="h-6 w-8">
        <path
          d="M 6 5 H 30 V 7 H 32 V 18 H 30 V 20 H 18 V 25 H 14 V 20 H 6 V 18 H 4 V 7 H 6 Z"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      </svg>
    )
  }
  if (styleId === 'caption') {
    return (
      <svg viewBox="0 0 36 28" className="h-6 w-8">
        <rect
          x="4"
          y="6"
          width="28"
          height="16"
          rx="3"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 36 28" className="h-6 w-8">
      <path
        d="M 9 5 H 27 Q 32 5 32 10 V 15 Q 32 20 27 20 H 18 L 12 26 L 13 20 H 9 Q 4 20 4 15 V 10 Q 4 5 9 5 Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  )
}

export default function StudioControls({
  mode,
  selectedBubble,
  cutout,
  dispatch,
  mobileTab,
}: StudioControlsProps) {
  if (mode === 'discord-cutout') {
    return (
      <div className="space-y-4 text-xs">
        <div className="space-y-1.5">
          <div className="font-semibold uppercase tracking-wider text-gray-400">
            Cutout Style
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'cutout', label: 'Cut-out (Transparent)' },
                { id: 'classic', label: 'Classic (White)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => dispatch({ type: 'UPDATE_CUTOUT', patch: { renderStyle: opt.id } })}
                className={`rounded-lg border px-2.5 py-2 text-left font-medium transition-colors ${
                  cutout.renderStyle === opt.id
                    ? 'border-primary bg-primary/20 text-white'
                    : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/25'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="font-semibold uppercase tracking-wider text-gray-400">
            Edge Position
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(['top', 'bottom', 'both'] as const).map((pos) => (
              <button
                key={pos}
                type="button"
                onClick={() => dispatch({ type: 'UPDATE_CUTOUT', patch: { position: pos } })}
                className={`rounded-lg border px-2 py-2 font-medium capitalize transition-colors ${
                  cutout.position === pos
                    ? 'border-primary bg-primary/20 text-white'
                    : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/25'
                }`}
              >
                {pos}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="font-semibold uppercase tracking-wider text-gray-400">
            Tail Alignment
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(['left', 'center', 'right'] as const).map((align) => (
              <button
                key={align}
                type="button"
                onClick={() => dispatch({ type: 'UPDATE_CUTOUT', patch: { tailAlign: align } })}
                className={`rounded-lg border px-2 py-2 font-medium capitalize transition-colors ${
                  cutout.tailAlign === align
                    ? 'border-primary bg-primary/20 text-white'
                    : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/25'
                }`}
              >
                {align}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="space-y-1.5">
            <div className="font-semibold uppercase tracking-wider text-gray-400">Shape</div>
            <div className="grid grid-cols-2 gap-2">
              {(['rounded', 'boxy'] as const).map((shape) => (
                <button
                  key={shape}
                  type="button"
                  onClick={() => dispatch({ type: 'UPDATE_CUTOUT', patch: { shape } })}
                  className={`rounded-lg border px-2.5 py-1.5 font-medium capitalize ${
                    cutout.shape === shape
                      ? 'border-primary bg-primary/20 text-white'
                      : 'border-white/10 bg-white/5 text-gray-300'
                  }`}
                >
                  {shape}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="font-semibold uppercase tracking-wider text-gray-400">Depth</div>
            <div className="grid grid-cols-3 gap-2">
              {(['slim', 'normal', 'big'] as const).map((depth) => (
                <button
                  key={depth}
                  type="button"
                  onClick={() => dispatch({ type: 'UPDATE_CUTOUT', patch: { depth } })}
                  className={`rounded-lg border px-2 py-1.5 font-medium capitalize whitespace-nowrap ${
                    cutout.depth === depth
                      ? 'border-primary bg-primary/20 text-white'
                      : 'border-white/10 bg-white/5 text-gray-300'
                  }`}
                >
                  {depth}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const showStyleSection = !mobileTab || mobileTab === 'style'
  const showTextSection = !mobileTab || mobileTab === 'text'
  const showMoreSection = !mobileTab || mobileTab === 'more'

  const handleStylePick = (styleId: BubbleStyleId) => {
    trackEditorEvent('style_select', { style_kind: 'bubble', bubble_style: styleId })
    if (!selectedBubble) {
      dispatch({
        type: 'ADD_BUBBLE',
        bubble: {
          style: styleId,
          showTail: styleId !== 'caption',
        },
      })
      return
    }
    dispatch({
      type: 'UPDATE_BUBBLE',
      id: selectedBubble.id,
      patch: {
        style: styleId,
        showTail: styleId === 'caption' ? false : true,
      },
    })
  }

  return (
    <div className="space-y-3.5 text-xs">
      {showStyleSection ? (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-semibold uppercase tracking-wider text-gray-400">
              Bubble Style
            </span>
            {!selectedBubble ? (
              <span className="text-[11px] text-primary">Click to add</span>
            ) : null}
          </div>
          <div
            className={
              mobileTab === 'style'
                ? 'flex gap-2 overflow-x-auto pb-1'
                : 'grid grid-cols-4 gap-1.5'
            }
          >
            {BUBBLE_STYLES.map((meta) => {
              const active = selectedBubble?.style === meta.id
              return (
                <button
                  key={meta.id}
                  type="button"
                  onClick={() => handleStylePick(meta.id)}
                  className={`flex shrink-0 flex-col items-center justify-center rounded-lg border px-2 py-1.5 transition-colors ${
                    active
                      ? 'border-primary bg-primary/20 text-white'
                      : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/25 hover:text-white'
                  }`}
                  title={meta.label}
                >
                  <MiniBubbleIcon styleId={meta.id} />
                  <span className="mt-0.5 text-[10px] font-medium">{meta.shortLabel}</span>
                </button>
              )
            })}
          </div>
        </div>
      ) : null}

      {showTextSection ? (
        <div className="space-y-2.5">
          {selectedBubble ? (
            <div>
              <label className="mb-1 block font-semibold uppercase tracking-wider text-gray-400">
                Bubble Text
              </label>
              <textarea
                rows={2}
                value={selectedBubble.text}
                onChange={(e) =>
                  dispatch({
                    type: 'UPDATE_BUBBLE',
                    id: selectedBubble.id,
                    patch: { text: e.target.value },
                    commitHistory: false,
                  })
                }
                placeholder="Type meme text..."
                className="w-full rounded-lg border border-white/15 bg-black/25 px-2.5 py-1.5 text-xs text-white placeholder:text-gray-500 focus:border-primary focus:outline-none"
              />
            </div>
          ) : (
            <p className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-gray-400">
              Select a bubble on the canvas or click + Add Bubble to customize text.
            </p>
          )}

          {selectedBubble ? (
            <>
              <div className="space-y-1">
                <span className="font-semibold uppercase tracking-wider text-gray-400">Font</span>
                <div className="grid grid-cols-4 gap-1.5">
                  {(Object.keys(FONT_STACKS) as BubbleFontId[]).map((fontId) => (
                    <button
                      key={fontId}
                      type="button"
                      onClick={() =>
                        dispatch({
                          type: 'UPDATE_BUBBLE',
                          id: selectedBubble.id,
                          patch: { font: fontId },
                        })
                      }
                      className={`rounded-md border px-2 py-1 font-medium ${
                        selectedBubble.font === fontId
                          ? 'border-primary bg-primary/20 text-white'
                          : 'border-white/10 bg-white/5 text-gray-300'
                      }`}
                    >
                      {FONT_STACKS[fontId].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="w-10 font-semibold uppercase tracking-wider text-gray-400">
                  Size
                </span>
                <input
                  type="range"
                  min={14}
                  max={52}
                  value={selectedBubble.fontSize}
                  onChange={(e) =>
                    dispatch({
                      type: 'UPDATE_BUBBLE',
                      id: selectedBubble.id,
                      patch: { fontSize: Number(e.target.value) },
                      commitHistory: false,
                    })
                  }
                  aria-label="Font size"
                  className="flex-1 accent-primary"
                />
                <span className="w-8 text-right tabular-nums text-gray-300">
                  {selectedBubble.fontSize}
                </span>
              </div>
            </>
          ) : null}
        </div>
      ) : null}

      {showMoreSection && selectedBubble ? (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="font-semibold uppercase tracking-wider text-gray-400">Theme</span>
            <div className="flex items-center gap-2">
              {BUBBLE_THEMES.map((theme) => {
                const active = selectedBubble.bgColor === theme.bgColor
                return (
                  <button
                    key={theme.id}
                    type="button"
                    aria-label={`Theme ${theme.label}`}
                    onClick={() =>
                      dispatch({
                        type: 'UPDATE_BUBBLE',
                        id: selectedBubble.id,
                        patch: {
                          bgColor: theme.bgColor,
                          textColor: theme.textColor,
                          borderColor: theme.borderColor,
                        },
                      })
                    }
                    className={`h-6 w-6 rounded-full border-2 transition-transform ${theme.swatchClass} ${
                      active ? 'scale-110 ring-2 ring-primary' : 'opacity-85 hover:opacity-100'
                    }`}
                  />
                )
              })}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-semibold uppercase tracking-wider text-gray-400">Stroke</span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { value: 2, label: 'Thin' },
                  { value: 4, label: 'Med' },
                  { value: 6, label: 'Bold' },
                ] as Array<{ value: StrokeWeight; label: string }>
              ).map((sw) => (
                <button
                  key={sw.value}
                  type="button"
                  onClick={() =>
                    dispatch({
                      type: 'UPDATE_BUBBLE',
                      id: selectedBubble.id,
                      patch: { strokeWidth: sw.value },
                    })
                  }
                  className={`rounded-md border px-2.5 py-1 font-medium ${
                    selectedBubble.strokeWidth === sw.value
                      ? 'border-primary bg-primary/20 text-white'
                      : 'border-white/10 bg-white/5 text-gray-300'
                  }`}
                >
                  {sw.label}
                </button>
              ))}
            </div>
          </div>

          {selectedBubble.style !== 'caption' ? (
            <div className="flex items-center justify-between">
              <span className="font-semibold uppercase tracking-wider text-gray-400">
                Bubble Tail
              </span>
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'UPDATE_BUBBLE',
                    id: selectedBubble.id,
                    patch: { showTail: !selectedBubble.showTail },
                  })
                }
                className={`rounded-md border px-3 py-1 font-medium ${
                  selectedBubble.showTail
                    ? 'border-primary bg-primary/20 text-white'
                    : 'border-white/10 bg-white/5 text-gray-400'
                }`}
              >
                {selectedBubble.showTail ? 'On (Drag Blue Dot)' : 'Off'}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
