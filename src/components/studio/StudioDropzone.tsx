'use client'

import { useId, useState } from 'react'
import { ArrowRight, Upload } from 'lucide-react'
import {
  computeBubbleGeometry,
  computeCutoutPaths,
  computeCutoutStrokeWidth,
} from '@/lib/studio/svgGeometry'
import type {
  BubbleItem,
  BubbleStyleId,
  CutoutConfig,
  EditorMode,
} from '@/lib/studio/types'

export interface StudioDropzoneProps {
  mode: EditorMode
  defaultBubbleStyle: BubbleStyleId
  cutout: CutoutConfig
  primaryExport: 'png' | 'gif'
  presetSlug?: string
  presetBadge?: string
  presetHint?: string
  onClickTriggerUpload: () => void
  onFileDrop: (file: File) => void
  onStartBlankCanvas?: () => void
}

const STAGE_W = 220
const STAGE_H = 120

function buildPreviewBubble(
  style: BubbleStyleId,
  overrides?: Partial<BubbleItem>,
): BubbleItem {
  const isChatBlue = style === 'chat-blue'
  const isCaption = style === 'caption'
  const isThought = style === 'thought'
  const isShout = style === 'shout'
  const isPixel = style === 'pixel'
  const isManga = style === 'manga'

  return {
    id: `preview-${style}`,
    style,
    text: '',
    x: 50,
    y: isCaption ? 50 : 42,
    width: isShout ? 72 : isThought ? 70 : isPixel ? 74 : isManga ? 64 : 68,
    height: isShout ? 62 : isThought ? 56 : isCaption ? 46 : 50,
    tailTip: isChatBlue ? { x: 24, y: 88 } : { x: 34, y: 90 },
    showTail: !isCaption,
    font: isManga ? 'manga' : isPixel ? 'pixel' : isChatBlue ? 'clean' : 'comic',
    fontSize: 20,
    bgColor: isChatBlue ? '#007AFF' : '#FFFFFF',
    textColor: isChatBlue ? '#FFFFFF' : '#0B0C10',
    borderColor: isChatBlue ? '#005EC4' : '#0B0C10',
    strokeWidth: isChatBlue ? 2 : style === 'whisper' ? 2 : 4,
    opacity: 1,
    ...overrides,
  }
}

function CutoutVectorStage({ cutout }: { cutout: CutoutConfig }) {
  const rawId = useId()
  const patternId = `cutout-checker-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const clipId = `cutout-clip-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`

  const geometry = computeCutoutPaths(cutout, STAGE_W, STAGE_H)
  const strokeW = Math.max(3, Math.round(computeCutoutStrokeWidth(cutout.depth, STAGE_W) * 1.15))
  const isTransparentCutout = cutout.renderStyle === 'cutout'
  const fillPaint = isTransparentCutout ? `url(#${patternId})` : '#FFFFFF'

  return (
    <div
      data-testid="dropzone-vector-stage"
      data-mode="discord-cutout"
      data-cutout-position={cutout.position}
      data-cutout-shape={cutout.shape}
      data-cutout-tail={cutout.tailAlign}
      data-cutout-depth={cutout.depth}
      data-cutout-style={cutout.renderStyle}
      className="relative"
    >
      <svg
        viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
        className="h-[108px] w-[198px] sm:h-[120px] sm:w-[220px] drop-shadow-[0_4px_0_rgba(11,12,16,0.28)]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={patternId}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <rect width="12" height="12" fill="var(--stage-checker-a, #1D1F27)" />
            <rect width="6" height="6" fill="var(--stage-checker-b, #2B2F3B)" />
            <rect x="6" y="6" width="6" height="6" fill="var(--stage-checker-b, #2B2F3B)" />
          </pattern>
          <clipPath id={clipId}>
            <rect x="2" y="2" width={STAGE_W - 4} height={STAGE_H - 4} rx="14" />
          </clipPath>
        </defs>

        <g clipPath={`url(#${clipId})`}>
          {/* Abstract image card representing uploaded photo or GIF */}
          <rect x="0" y="0" width={STAGE_W} height={STAGE_H} fill="#5865F2" />
          <path
            d={`M 0 ${STAGE_H} L 54 64 L 96 92 L 146 52 L ${STAGE_W} 96 V ${STAGE_H} Z`}
            fill="#0B0C10"
            opacity="0.22"
          />
          <circle
            cx={cutout.tailAlign === 'right' ? 54 : 166}
            cy={cutout.position === 'bottom' ? 42 : 66}
            r="10"
            fill="#B8FF01"
            stroke="#0B0C10"
            strokeWidth="3"
          />

          {/* Top cutout */}
          {geometry.topPath ? (
            <path
              data-testid="cutout-top-path"
              d={geometry.topPath}
              fill={fillPaint}
            />
          ) : null}
          {geometry.topStrokePath ? (
            <path
              d={geometry.topStrokePath}
              fill="none"
              stroke="#0B0C10"
              strokeWidth={strokeW}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ) : null}

          {/* Bottom cutout */}
          {geometry.bottomPath ? (
            <path
              data-testid="cutout-bottom-path"
              d={geometry.bottomPath}
              fill={fillPaint}
            />
          ) : null}
          {geometry.bottomStrokePath ? (
            <path
              d={geometry.bottomStrokePath}
              fill="none"
              stroke="#0B0C10"
              strokeWidth={strokeW}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ) : null}
        </g>

        {/* Outer arcade card border */}
        <rect
          x="2"
          y="2"
          width={STAGE_W - 4}
          height={STAGE_H - 4}
          rx="14"
          fill="none"
          stroke="#0B0C10"
          strokeWidth="3.5"
        />
      </svg>

      <span className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border-2 border-[#0B0C10] bg-[var(--bg-card)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-[var(--text-primary)] shadow-[2px_2px_0_#0B0C10]">
        {cutout.position} · {cutout.shape} · {isTransparentCutout ? 'alpha' : 'classic'}
      </span>
    </div>
  )
}

function FreeBubbleVectorStage({
  styleId,
  primaryExport,
  presetSlug,
  presetBadge,
}: {
  styleId: BubbleStyleId
  primaryExport: 'png' | 'gif'
  presetSlug?: string
  presetBadge?: string
}) {
  const isMultiDialogue = presetSlug === 'add-speech-bubble-to-image'
  const isNoWatermark = presetSlug === 'no-watermark-speech-bubble'
  const isGifPage = primaryExport === 'gif'

  const primaryBubble = buildPreviewBubble(
    styleId,
    isMultiDialogue
      ? { x: 38, y: 40, width: 52, height: 44, tailTip: { x: 24, y: 86 } }
      : undefined,
  )
  const geometry = computeBubbleGeometry(primaryBubble, STAGE_W, STAGE_H)

  const secondaryBubble = isMultiDialogue
    ? buildPreviewBubble(styleId === 'thought' ? 'classic' : 'thought', {
        id: 'preview-secondary',
        x: 68,
        y: 52,
        width: 48,
        height: 40,
        tailTip: { x: 80, y: 92 },
        bgColor: '#B8FF01',
      })
    : null
  const secondaryGeometry = secondaryBubble
    ? computeBubbleGeometry(secondaryBubble, STAGE_W, STAGE_H)
    : null

  const lineColor = styleId === 'chat-blue' ? '#FFFFFF' : '#0B0C10'
  const accentLineColor = styleId === 'chat-blue' ? 'rgba(255,255,255,0.68)' : '#5865F2'
  const strokeWidth = styleId === 'chat-blue' ? 2.6 : styleId === 'whisper' ? 2.6 : 3.5

  const boxCx = geometry.textBox.x + geometry.textBox.width / 2
  const boxCy = geometry.textBox.y + geometry.textBox.height / 2
  const lineW1 = Math.max(28, geometry.textBox.width * 0.62)
  const lineW2 = Math.max(18, geometry.textBox.width * 0.4)
  const lineH = styleId === 'pixel' ? 5 : 5.5
  const lineRx = styleId === 'pixel' ? 0 : 2.75

  const cornerBadge =
    presetBadge ??
    (isGifPage
      ? 'GIF · Multi-Frame'
      : isNoWatermark
        ? '0 Watermarks'
        : null)

  return (
    <div
      data-testid="dropzone-vector-stage"
      data-mode="free-bubbles"
      data-bubble-style={styleId}
      data-primary-export={primaryExport}
      className="relative"
    >
      <svg
        viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
        className="h-[108px] w-[198px] sm:h-[120px] sm:w-[220px] drop-shadow-[0_4px_0_rgba(11,12,16,0.28)]"
        aria-hidden="true"
      >
        {secondaryGeometry && secondaryBubble ? (
          <g data-testid="bubble-secondary-path" opacity="0.92">
            <path
              d={secondaryGeometry.path}
              fill={secondaryBubble.bgColor}
              stroke="#0B0C10"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            {secondaryGeometry.extraCircles.map((c, idx) => (
              <circle
                key={idx}
                cx={c.cx}
                cy={c.cy}
                r={c.r}
                fill={secondaryBubble.bgColor}
                stroke="#0B0C10"
                strokeWidth="2.5"
              />
            ))}
          </g>
        ) : null}

        <g data-testid="bubble-primary-path">
          <path
            d={geometry.path}
            fill={primaryBubble.bgColor}
            stroke={primaryBubble.borderColor}
            strokeWidth={strokeWidth}
            strokeDasharray={geometry.strokeDasharray}
            strokeLinejoin={styleId === 'pixel' ? 'miter' : 'round'}
            strokeLinecap="round"
          />

          {geometry.extraCircles.map((c, idx) => (
            <circle
              key={idx}
              cx={c.cx}
              cy={c.cy}
              r={c.r}
              fill={primaryBubble.bgColor}
              stroke={primaryBubble.borderColor}
              strokeWidth={Math.max(2, strokeWidth - 0.8)}
            />
          ))}

          {/* Abstract text lines inside bubble */}
          <rect
            x={boxCx - lineW1 / 2}
            y={boxCy - 7}
            width={lineW1}
            height={lineH}
            rx={lineRx}
            fill={lineColor}
          />
          <rect
            x={boxCx - lineW2 / 2}
            y={boxCy + 3}
            width={lineW2}
            height={lineH}
            rx={lineRx}
            fill={accentLineColor}
          />

          {/* 360° draggable tail handle hint */}
          {primaryBubble.showTail ? (
            <circle
              cx={geometry.tailPoint.x}
              cy={geometry.tailPoint.y}
              r="5.5"
              fill="#00E5FF"
              stroke="#0B0C10"
              strokeWidth="2.5"
            />
          ) : null}
        </g>
      </svg>

      {cornerBadge ? (
        <span className="pointer-events-none absolute -right-2 -top-1 rotate-[3deg] whitespace-nowrap rounded-md border-2 border-[#0B0C10] bg-[#B8FF01] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-[#0B0C10] shadow-[2px_2px_0_#0B0C10]">
          {cornerBadge}
        </span>
      ) : null}
    </div>
  )
}

function getDefaultHint(
  mode: EditorMode,
  defaultBubbleStyle: BubbleStyleId,
  cutout: CutoutConfig,
  primaryExport: 'png' | 'gif',
): string {
  if (mode === 'discord-cutout') {
    if (cutout.position === 'bottom') {
      return 'Bottom inverted transparent speech bubble cutout for Discord.'
    }
    if (cutout.position === 'both') {
      return 'Dual top & bottom transparent speech bubble cutouts for Discord.'
    }
    return 'Instant full-width speech bubble cutout for Discord.'
  }

  if (primaryExport === 'gif') {
    return 'Add editable bubbles to animated GIFs while keeping loops under 10MB.'
  }

  switch (defaultBubbleStyle) {
    case 'thought':
      return 'Cloud thought bubble with a 360° draggable 3-dot trail.'
    case 'manga':
      return 'High-contrast manga & anime ink bubbles ready for panels.'
    case 'shout':
      return 'Spiky shout burst for loud comic punchlines and dialogue.'
    case 'whisper':
      return 'Dashed whisper border for quiet asides and subtext.'
    case 'chat-blue':
      return 'Modern messaging pill bubble in blue, white & dark themes.'
    case 'pixel':
      return '8-bit stepped pixel RPG dialogue box for games & overlays.'
    case 'caption':
      return 'Clean tail-free caption box for quotes, labels & thumbnails.'
    case 'classic':
    default:
      return 'Add editable speech, thought & manga bubbles anywhere.'
  }
}

export default function StudioDropzone({
  mode,
  defaultBubbleStyle,
  cutout,
  primaryExport,
  presetSlug,
  presetBadge,
  presetHint,
  onClickTriggerUpload,
  onFileDrop,
  onStartBlankCanvas,
}: StudioDropzoneProps) {
  const [dragActive, setDragActive] = useState(false)
  const isCutout = mode === 'discord-cutout'
  const hint =
    presetHint ?? getDefaultHint(mode, defaultBubbleStyle, cutout, primaryExport)

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Upload an image or GIF"
      onClick={onClickTriggerUpload}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClickTriggerUpload()
        }
      }}
      onDragOver={(e) => {
        e.preventDefault()
        setDragActive(true)
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setDragActive(false)
        }
      }}
      onDrop={(e) => {
        e.preventDefault()
        setDragActive(false)
        const file = e.dataTransfer.files?.[0]
        if (file) {
          onFileDrop(file)
        }
      }}
      className={`group relative flex min-h-[240px] lg:min-h-[435px] w-full flex-col items-center justify-center rounded-2xl border-[2.5px] border-dashed px-5 py-8 text-center transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)] ${
        dragActive
          ? 'scale-[1.01] border-[var(--accent-cyan)] bg-[var(--accent-cyan)]/10 ring-4 ring-[var(--accent-cyan)]/25'
          : 'border-[var(--stage-ring)]/70 bg-[var(--bg-card)] hover:border-[var(--accent-cyan)] hover:bg-[var(--bg-card-hover)]'
      }`}
      style={{
        backgroundImage:
          'radial-gradient(var(--halftone-dot) 1.25px, transparent 1.25px)',
        backgroundSize: '18px 18px',
      }}
    >
      <div className="mb-5 transition-transform duration-150 group-hover:-translate-y-1">
        {isCutout ? (
          <CutoutVectorStage cutout={cutout} />
        ) : (
          <FreeBubbleVectorStage
            styleId={defaultBubbleStyle}
            primaryExport={primaryExport}
            presetSlug={presetSlug}
            presetBadge={presetBadge}
          />
        )}
      </div>

      <h2 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
        Drop an image or GIF here
      </h2>

      <p className="mt-1.5 max-w-sm text-xs sm:text-sm text-[var(--text-secondary)]">
        {hint}
      </p>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onClickTriggerUpload()
        }}
        className={`mt-5 h-11 px-5 text-sm ${
          isCutout ? 'btn-arcade-discord' : 'btn-arcade-lime'
        }`}
      >
        <Upload className="h-4 w-4" />
        Choose Image or GIF
      </button>

      <p className="mt-4 text-[11px] sm:text-xs text-[var(--text-muted)]">
        Or press <kbd className="kbd-keycap">Ctrl+V</kbd> to paste a screenshot · PNG, JPG, WebP, GIF ≤ 15MB
      </p>

      {!isCutout && onStartBlankCanvas ? (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-secondary)]">
          <span>No photo?</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onStartBlankCanvas()
            }}
            className="inline-flex items-center gap-1 font-display font-bold text-[var(--text-primary)] underline decoration-[var(--cta-lime)] decoration-2 underline-offset-4 hover:opacity-80 cursor-pointer"
          >
            Start with a Blank Transparent Canvas
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}
    </div>
  )
}
