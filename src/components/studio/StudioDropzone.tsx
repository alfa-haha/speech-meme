'use client'

import { useState } from 'react'
import { ArrowRight, Upload } from 'lucide-react'
import type { EditorMode } from '@/lib/studio/types'

interface StudioDropzoneProps {
  mode: EditorMode
  onClickTriggerUpload: () => void
  onFileDrop: (file: File) => void
  onStartBlankCanvas?: () => void
}

function CutoutVectorBadge() {
  return (
    <svg
      viewBox="0 0 120 88"
      className="h-20 w-28 drop-shadow-[0_4px_0_rgba(11,12,16,0.28)]"
      aria-hidden="true"
    >
      {/* Card frame representing an uploaded image with top Discord cutout */}
      <rect
        x="10"
        y="10"
        width="100"
        height="68"
        rx="14"
        fill="#5865F2"
        stroke="#0B0C10"
        strokeWidth="4"
      />
      {/* Subtle geometric hill silhouette inside card */}
      <path
        d="M 14 68 L 40 46 L 62 62 L 82 40 L 106 64 V 66 Q 106 74 96 74 H 24 Q 14 74 14 66 Z"
        fill="#0B0C10"
        opacity="0.18"
      />
      {/* Top full-width transparent speech bubble cutout notch */}
      <path
        d="M 10 10 H 110 V 24 Q 110 34 94 34 H 54 L 40 46 L 42 34 H 26 Q 10 34 10 24 Z"
        fill="#FFFFFF"
        stroke="#0B0C10"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="90" cy="52" r="6" fill="#B8FF01" stroke="#0B0C10" strokeWidth="3" />
    </svg>
  )
}

function EditableBubblesBadge() {
  return (
    <svg
      viewBox="0 0 128 88"
      className="h-20 w-28 drop-shadow-[0_4px_0_rgba(11,12,16,0.28)]"
      aria-hidden="true"
    >
      {/* Back thought bubble */}
      <path
        d="M 66 28 C 66 18 76 12 86 15 C 94 10 108 14 109 24 C 118 26 118 39 109 42 C 107 49 96 51 89 48 C 80 51 69 47 68 40 C 61 38 61 31 66 28 Z"
        fill="#B8FF01"
        stroke="#0B0C10"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <circle cx="77" cy="54" r="4" fill="#B8FF01" stroke="#0B0C10" strokeWidth="3" />
      {/* Front classic speech bubble */}
      <path
        d="M 14 26 Q 14 16 26 16 H 70 Q 82 16 82 26 V 48 Q 82 58 70 58 H 42 L 26 74 L 30 58 H 26 Q 14 58 14 48 Z"
        fill="#FFFFFF"
        stroke="#0B0C10"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Editable text lines */}
      <rect x="28" y="30" width="40" height="5.5" rx="2.75" fill="#0B0C10" />
      <rect x="28" y="40" width="26" height="5.5" rx="2.75" fill="#5865F2" />
      {/* Cyan 360-deg tail handle hint */}
      <circle cx="26" cy="74" r="5.5" fill="#00E5FF" stroke="#0B0C10" strokeWidth="2.8" />
    </svg>
  )
}

export default function StudioDropzone({
  mode,
  onClickTriggerUpload,
  onFileDrop,
  onStartBlankCanvas,
}: StudioDropzoneProps) {
  const [dragActive, setDragActive] = useState(false)
  const isCutout = mode === 'discord-cutout'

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
      <div className="mb-3 transition-transform duration-150 group-hover:-translate-y-1">
        {isCutout ? <CutoutVectorBadge /> : <EditableBubblesBadge />}
      </div>

      <h2 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
        Drop an image or GIF here
      </h2>

      <p className="mt-1.5 max-w-sm text-xs sm:text-sm text-[var(--text-secondary)]">
        {isCutout
          ? 'Instant full-width speech bubble cutout for Discord.'
          : 'Add editable speech, thought & manga bubbles anywhere.'}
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
