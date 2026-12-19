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
  isEmpty?: boolean
  defaultBubbleStyle?: BubbleStyleId
  onSelectDefaultStyle?: (style: BubbleStyleId) => void
}

function CutoutShapeIcon({
  shape,
  active,
}: {
  shape: 'rounded' | 'boxy'
  active: boolean
}) {
  const stroke = active ? '#FFFFFF' : 'currentColor'
  const fill = active ? 'rgba(255,255,255,0.22)' : 'rgba(128,128,128,0.18)'
  return (
    <svg viewBox="0 0 40 20" className="h-4 w-8 shrink-0" aria-hidden="true">
      {shape === 'rounded' ? (
        <path
          d="M 2 3 A 20 8 0 0 0 11 10.1 L 12 18 L 18 10.8 A 20 8 0 0 0 38 3 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M 2 2 V 8 Q 2 12 6 12 H 11 L 12 18 L 17 12 H 34 Q 38 12 38 8 V 2 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      )}
    </svg>
  )
}

function MiniBubbleIcon({ styleId }: { styleId: BubbleStyleId }) {
  if (styleId === 'thought') {
    return (
      <svg viewBox="0 0 36 28" className="h-6 w-8 drop-shadow-[0_1px_0_rgba(11,12,16,0.35)]">
        <path
          d="M 8 16 C 5 16 4 12 7 10 C 7 6 12 4 16 6 C 20 3 26 5 27 9 C 31 10 31 15 27 17 C 27 20 22 21 18 19 C 14 21 9 19 8 16 Z"
          fill="#FFFFFF"
          stroke="#0B0C10"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="13" cy="23" r="1.9" fill="#FFFFFF" stroke="#0B0C10" strokeWidth="1.8" />
        <circle cx="9.8" cy="26" r="1.2" fill="#FFFFFF" stroke="#0B0C10" strokeWidth="1.5" />
      </svg>
    )
  }
  if (styleId === 'shout') {
    return (
      <svg viewBox="0 0 36 28" className="h-6 w-8 drop-shadow-[0_1px_0_rgba(11,12,16,0.35)]">
        <polygon
          points="18,2 22,8 30,5 27,12 34,16 26,19 29,25 21,21 15,26 14,20 5,22 9,15 3,10 11,9 10,3 16,7"
          fill="#FFFFFF"
          stroke="#0B0C10"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  if (styleId === 'manga') {
    return (
      <svg viewBox="0 0 36 28" className="h-6 w-8 drop-shadow-[0_1px_0_rgba(11,12,16,0.35)]">
        <path
          d="M 18 20 A 14 8.5 0 1 1 13.5 19.55 Q 11 22.5 9.5 25.5 Q 14.5 22.5 18 20 Z"
          fill="#FFFFFF"
          stroke="#0B0C10"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  if (styleId === 'whisper') {
    return (
      <svg viewBox="0 0 36 28" className="h-6 w-8 drop-shadow-[0_1px_0_rgba(11,12,16,0.35)]">
        <path
          d="M 8 5 H 28 Q 32 5 32 9 V 16 Q 32 20 28 20 H 18 L 13 25 L 14 20 H 8 Q 4 20 4 16 V 9 Q 4 5 8 5 Z"
          fill="#FFFFFF"
          stroke="#0B0C10"
          strokeWidth="2.2"
          strokeLinejoin="round"
          strokeDasharray="3.2 2.2"
        />
      </svg>
    )
  }
  if (styleId === 'chat-blue') {
    return (
      <svg viewBox="0 0 36 28" className="h-6 w-8 drop-shadow-[0_1px_0_rgba(11,12,16,0.22)]">
        <path
          d="M 11 5 H 25 Q 32 5 32 12 V 13 Q 32 20 25 20 H 12 Q 7.5 23 4 24.5 Q 5.2 20 5.2 15 V 12 Q 5.2 5 11 5 Z"
          fill="#007AFF"
        />
        <circle cx="13.5" cy="12.5" r="1.5" fill="#FFFFFF" />
        <circle cx="18.5" cy="12.5" r="1.5" fill="#FFFFFF" />
        <circle cx="23.5" cy="12.5" r="1.5" fill="#FFFFFF" />
      </svg>
    )
  }
  if (styleId === 'pixel') {
    return (
      <svg viewBox="0 0 36 28" className="h-6 w-8 drop-shadow-[0_1px_0_rgba(11,12,16,0.35)]">
        <path
          d="M 6 5 H 30 V 7 H 32 V 18 H 30 V 20 H 18 V 25 H 14 V 20 H 6 V 18 H 4 V 7 H 6 Z"
          fill="#FFFFFF"
          stroke="#0B0C10"
          strokeWidth="2.4"
          strokeLinejoin="miter"
        />
      </svg>
    )
  }
  if (styleId === 'caption') {
    return (
      <svg viewBox="0 0 36 28" className="h-6 w-8 drop-shadow-[0_1px_0_rgba(11,12,16,0.35)]">
        <rect
          x="4"
          y="6"
          width="28"
          height="16"
          rx="3"
          fill="#FFFFFF"
          stroke="#0B0C10"
          strokeWidth="2.4"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 36 28" className="h-6 w-8 drop-shadow-[0_1px_0_rgba(11,12,16,0.35)]">
      <path
        d="M 9 5 H 27 Q 32 5 32 10 V 15 Q 32 20 27 20 H 18 L 12 26 L 13 20 H 9 Q 4 20 4 15 V 10 Q 4 5 9 5 Z"
        fill="#FFFFFF"
        stroke="#0B0C10"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const sectionHeadingClass =
  'font-display text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]'

const optionActiveLimeClass =
  'border-2 border-[#0B0C10] bg-[var(--cta-lime)] text-[#0B0C10] font-bold shadow-[0_2px_0_#0B0C10] cursor-pointer'

const optionInactiveClass =
  'border border-[var(--border-subtle)] bg-[var(--bg-tray)] text-[var(--text-secondary)] hover:border-[var(--stage-ring)] hover:text-[var(--text-primary)] font-semibold cursor-pointer'

const cutoutActiveClass =
  'border-2 border-[#0B0C10] bg-[var(--accent-discord)] text-white font-bold shadow-[0_2px_0_#0B0C10] cursor-pointer'

export default function StudioControls({
  mode,
  selectedBubble,
  cutout,
  dispatch,
  mobileTab,
  isEmpty = false,
  defaultBubbleStyle = 'classic',
  onSelectDefaultStyle,
}: StudioControlsProps) {
  if (mode === 'discord-cutout') {
    return (
      <div className="space-y-4 text-xs">
        <div className="space-y-1.5">
          <div className={sectionHeadingClass}>Shape</div>
          <div className="grid grid-cols-2 gap-2">
            {(['rounded', 'boxy'] as const).map((shape) => {
              const active = cutout.shape === shape
              return (
                <button
                  key={shape}
                  type="button"
                  aria-pressed={active}
                  onClick={() => dispatch({ type: 'UPDATE_CUTOUT', patch: { shape } })}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 capitalize transition-all ${
                    active ? cutoutActiveClass : optionInactiveClass
                  }`}
                >
                  <CutoutShapeIcon shape={shape} active={active} />
                  <span>{shape}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className={sectionHeadingClass}>Placement</div>
          <div className="grid grid-cols-3 gap-2">
            {(['top', 'bottom', 'both'] as const).map((pos) => (
              <button
                key={pos}
                type="button"
                aria-pressed={cutout.position === pos}
                onClick={() => dispatch({ type: 'UPDATE_CUTOUT', patch: { position: pos } })}
                className={`rounded-xl px-2 py-2 capitalize transition-all ${
                  cutout.position === pos ? cutoutActiveClass : optionInactiveClass
                }`}
              >
                {pos}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className={sectionHeadingClass}>Tail Position</div>
          <div className="grid grid-cols-3 gap-2">
            {(['left', 'center', 'right'] as const).map((align) => (
              <button
                key={align}
                type="button"
                aria-pressed={cutout.tailAlign === align}
                onClick={() => dispatch({ type: 'UPDATE_CUTOUT', patch: { tailAlign: align } })}
                className={`rounded-xl px-2 py-2 capitalize transition-all ${
                  cutout.tailAlign === align ? cutoutActiveClass : optionInactiveClass
                }`}
              >
                {align}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className={sectionHeadingClass}>Bubble Size</div>
          <div className="grid grid-cols-3 gap-2">
            {(['slim', 'normal', 'big'] as const).map((depth) => (
              <button
                key={depth}
                type="button"
                aria-pressed={cutout.depth === depth}
                onClick={() => dispatch({ type: 'UPDATE_CUTOUT', patch: { depth } })}
                className={`rounded-xl px-2 py-2 capitalize whitespace-nowrap transition-all ${
                  cutout.depth === depth ? cutoutActiveClass : optionInactiveClass
                }`}
              >
                {depth}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className={sectionHeadingClass}>Style</div>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: 'cutout', label: 'Cut-out', hint: 'Transparent' },
                { id: 'classic', label: 'Classic', hint: 'White + border' },
              ] as const
            ).map((opt) => {
              const active = cutout.renderStyle === opt.id
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    dispatch({ type: 'UPDATE_CUTOUT', patch: { renderStyle: opt.id } })
                  }
                  className={`flex flex-col items-start rounded-xl px-2.5 py-2 text-left transition-all ${
                    active ? cutoutActiveClass : optionInactiveClass
                  }`}
                >
                  <span className="leading-tight">{opt.label}</span>
                  <span
                    className={`mt-0.5 text-[10px] font-medium ${
                      active ? 'text-white/85' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {opt.hint}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  const showStyleSection = !mobileTab || mobileTab === 'style'
  const showTextSection = !isEmpty && (!mobileTab || mobileTab === 'text')
  const showMoreSection = !isEmpty && (!mobileTab || mobileTab === 'more')

  const handleStylePick = (styleId: BubbleStyleId) => {
    trackEditorEvent('style_select', { style_kind: 'bubble', bubble_style: styleId })
    if (isEmpty) {
      if (onSelectDefaultStyle) {
        onSelectDefaultStyle(styleId)
      } else {
        dispatch({ type: 'SET_DEFAULT_BUBBLE_STYLE', style: styleId })
      }
      return
    }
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
    const patch: Partial<Omit<BubbleItem, 'id'>> = {
      style: styleId,
      showTail: styleId === 'caption' ? false : true,
    }
    const wasDefaultChat =
      selectedBubble.style === 'chat-blue' &&
      selectedBubble.bgColor.toUpperCase() === '#007AFF' &&
      selectedBubble.strokeWidth === 0

    if (styleId === 'chat-blue') {
      patch.font = 'clean'
      patch.bgColor = '#007AFF'
      patch.textColor = '#FFFFFF'
      patch.borderColor = '#005EC4'
      patch.strokeWidth = 0
    } else if (wasDefaultChat) {
      patch.bgColor = '#FFFFFF'
      patch.textColor = '#111827'
      patch.borderColor = '#111827'
      patch.strokeWidth = styleId === 'whisper' ? 2 : 4
    }

    if (styleId === 'pixel') {
      patch.font = 'pixel'
    } else if (styleId === 'manga') {
      patch.font = 'manga'
      if (!wasDefaultChat && (selectedBubble.strokeWidth === 6 || selectedBubble.strokeWidth === 0)) {
        patch.strokeWidth = 4
      }
    }

    dispatch({
      type: 'UPDATE_BUBBLE',
      id: selectedBubble.id,
      patch,
    })
  }

  return (
    <div className="space-y-3.5 text-xs">
      {showStyleSection ? (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className={sectionHeadingClass}>Bubble Style</span>
            {isEmpty ? (
              <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-tray)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
                Pre-select
              </span>
            ) : !selectedBubble ? (
              <span className="rounded-md border border-[#0B0C10] bg-[var(--cta-lime)] px-1.5 py-0.5 text-[10px] font-bold text-[#0B0C10]">
                Click to add
              </span>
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
              const active = isEmpty
                ? defaultBubbleStyle === meta.id
                : selectedBubble?.style === meta.id
              return (
                <button
                  key={meta.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleStylePick(meta.id)}
                  className={`flex shrink-0 flex-col items-center justify-center rounded-xl border-2 px-1.5 py-1.5 transition-all duration-150 cursor-pointer hover:-translate-y-1 hover:-rotate-2 ${
                    active
                      ? 'border-[#0B0C10] bg-[var(--bg-tray)] text-[var(--text-primary)] [box-shadow:var(--sticker-active-ring)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-tray)] text-[var(--text-secondary)] hover:border-[var(--stage-ring)] hover:text-[var(--text-primary)]'
                  }`}
                  title={meta.label}
                >
                  <MiniBubbleIcon styleId={meta.id} />
                  <span className="mt-0.5 text-[10px] font-bold tracking-tight">
                    {meta.shortLabel}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      ) : null}

      {isEmpty ? (
        <div className="rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-tray)] px-3.5 py-4 text-xs leading-relaxed text-[var(--text-secondary)]">
          Upload an image or open a blank canvas on the left to start typing and dragging tails.
        </div>
      ) : null}

      {showTextSection ? (
        <div className="space-y-2.5">
          {selectedBubble ? (
            <div>
              <label className={`mb-1 block ${sectionHeadingClass}`}>Bubble Text</label>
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
                className="w-full rounded-xl border-2 border-[var(--border-subtle)] bg-[var(--bg-tray)] px-2.5 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--stage-ring)] focus:ring-2 focus:ring-[var(--cta-lime)]/50 focus:outline-none transition-colors"
              />
            </div>
          ) : (
            <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-tray)] px-3 py-2 text-[var(--text-secondary)]">
              Select a bubble on the canvas or click + Add Bubble to customize text.
            </p>
          )}

          {selectedBubble ? (
            <>
              <div className="space-y-1">
                <span className={sectionHeadingClass}>Font</span>
                <div className="grid grid-cols-5 gap-1">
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
                      className={`rounded-lg px-1 py-1 text-[11px] whitespace-nowrap transition-all ${
                        selectedBubble.font === fontId
                          ? optionActiveLimeClass
                          : optionInactiveClass
                      }`}
                    >
                      {FONT_STACKS[fontId].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className={`w-10 ${sectionHeadingClass}`}>Size</span>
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
                  className="flex-1 accent-[var(--cta-lime)] cursor-pointer"
                />
                <span className="w-8 text-right font-mono font-bold tabular-nums text-[var(--text-primary)]">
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
            <span className={sectionHeadingClass}>Theme</span>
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
                    className={`h-6 w-6 rounded-full border-2 transition-transform cursor-pointer ${theme.swatchClass} ${
                      active
                        ? 'scale-110 ring-2 ring-[var(--cta-lime)] ring-offset-2 ring-offset-[var(--bg-card)]'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                  />
                )
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className={sectionHeadingClass}>Stroke</span>
            <div className="grid grid-cols-4 gap-1">
              {(
                [
                  { value: 0, label: 'None' },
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
                  className={`rounded-lg px-2 py-1 text-[11px] whitespace-nowrap transition-all ${
                    selectedBubble.strokeWidth === sw.value
                      ? optionActiveLimeClass
                      : optionInactiveClass
                  }`}
                >
                  {sw.label}
                </button>
              ))}
            </div>
          </div>

          {selectedBubble.style !== 'caption' ? (
            <div className="flex items-center justify-between">
              <span className={sectionHeadingClass}>Bubble Tail</span>
              <button
                type="button"
                onClick={() =>
                  dispatch({
                    type: 'UPDATE_BUBBLE',
                    id: selectedBubble.id,
                    patch: { showTail: !selectedBubble.showTail },
                  })
                }
                className={`rounded-lg px-3 py-1 transition-all ${
                  selectedBubble.showTail ? optionActiveLimeClass : optionInactiveClass
                }`}
              >
                {selectedBubble.showTail ? 'On (Drag Cyan Dot)' : 'Off'}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
