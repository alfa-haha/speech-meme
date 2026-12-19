'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, Copy, FlipHorizontal2, Pencil, Trash2 } from 'lucide-react'
import {
  computeBubbleGeometry,
  computeCutoutPaths,
  computeCutoutStrokeWidth,
} from '@/lib/studio/svgGeometry'
import {
  FONT_STACKS,
  MAX_BUBBLES,
  type BubbleItem,
  type StudioDocumentState,
} from '@/lib/studio/types'
import type { StudioAction } from '@/lib/studio/reducer'

interface StudioCanvasProps {
  state: StudioDocumentState
  dispatch: React.Dispatch<StudioAction>
  onFileDrop: (file: File) => void
  compactMobile?: boolean
}

type DragInteraction =
  | {
      kind: 'move'
      bubbleId: string
      startClientX: number
      startClientY: number
      origX: number
      origY: number
      origTailX: number
      origTailY: number
      snapshot: StudioDocumentState
      moved: boolean
    }
  | {
      kind: 'tail'
      bubbleId: string
      snapshot: StudioDocumentState
      moved: boolean
    }
  | {
      kind: 'resize'
      bubbleId: string
      corner: 'nw' | 'ne' | 'sw' | 'se'
      startClientX: number
      startClientY: number
      origX: number
      origY: number
      origW: number
      origH: number
      snapshot: StudioDocumentState
      moved: boolean
    }

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v))
}

export default function StudioCanvas({
  state,
  dispatch,
  onFileDrop,
  compactMobile = false,
}: StudioCanvasProps) {
  const maskId = useId().replace(/:/g, '_')
  const svgRef = useRef<SVGSVGElement | null>(null)
  const dragRef = useRef<DragInteraction | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [dragFileOver, setDragFileOver] = useState(false)

  const canvasW = 800
  const aspect = (state.media.height || 600) / Math.max(1, state.media.width || 800)
  const canvasH = Math.max(320, Math.min(960, Math.round(canvasW * aspect)))

  const selectedBubble =
    state.bubbles.find((b) => b.id === state.selectedBubbleId) ?? null
  const editingBubble =
    state.bubbles.find((b) => b.id === editingId) ?? null

  useEffect(() => {
    if (editingId && textareaRef.current) {
      textareaRef.current.focus()
      textareaRef.current.select()
    }
  }, [editingId])

  useEffect(() => {
    if (editingId && (state.mode !== 'free-bubbles' || !state.bubbles.some((b) => b.id === editingId))) {
      setEditingId(null)
    }
  }, [editingId, state.bubbles, state.mode])

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const drag = dragRef.current
      const svg = svgRef.current
      if (!drag || !svg) return

      const rect = svg.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return

      drag.moved = true

      if (drag.kind === 'tail') {
        const px = clamp(((e.clientX - rect.left) / rect.width) * 100, -10, 110)
        const py = clamp(((e.clientY - rect.top) / rect.height) * 100, -10, 110)
        dispatch({
          type: 'UPDATE_BUBBLE',
          id: drag.bubbleId,
          patch: { tailTip: { x: Number(px.toFixed(2)), y: Number(py.toFixed(2)) } },
          commitHistory: false,
        })
        return
      }

      const dxPct = ((e.clientX - drag.startClientX) / rect.width) * 100
      const dyPct = ((e.clientY - drag.startClientY) / rect.height) * 100

      if (drag.kind === 'move') {
        const nextX = clamp(drag.origX + dxPct, 5, 95)
        const nextY = clamp(drag.origY + dyPct, 5, 95)
        const deltaX = nextX - drag.origX
        const deltaY = nextY - drag.origY
        dispatch({
          type: 'UPDATE_BUBBLE',
          id: drag.bubbleId,
          patch: {
            x: Number(nextX.toFixed(2)),
            y: Number(nextY.toFixed(2)),
            tailTip: {
              x: Number(clamp(drag.origTailX + deltaX, -10, 110).toFixed(2)),
              y: Number(clamp(drag.origTailY + deltaY, -10, 110).toFixed(2)),
            },
          },
          commitHistory: false,
        })
        return
      }

      if (drag.kind === 'resize') {
        const signX = drag.corner === 'ne' || drag.corner === 'se' ? 1 : -1
        const signY = drag.corner === 'sw' || drag.corner === 'se' ? 1 : -1
        const nextW = clamp(drag.origW + signX * dxPct * 1.4, 14, 92)
        const nextH = clamp(drag.origH + signY * dyPct * 1.4, 10, 88)
        dispatch({
          type: 'UPDATE_BUBBLE',
          id: drag.bubbleId,
          patch: {
            width: Number(nextW.toFixed(2)),
            height: Number(nextH.toFixed(2)),
          },
          commitHistory: false,
        })
      }
    }

    const handlePointerUp = () => {
      const drag = dragRef.current
      if (!drag) return
      dragRef.current = null
      if (drag.moved) {
        dispatch({ type: 'PUSH_HISTORY_SNAPSHOT', snapshot: drag.snapshot })
      }
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)
    window.addEventListener('pointercancel', handlePointerUp)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
    }
  }, [dispatch])

  const startMove = (e: React.PointerEvent, bubble: BubbleItem) => {
    if (editingId === bubble.id) return
    e.stopPropagation()
    dispatch({ type: 'SELECT_BUBBLE', id: bubble.id })
    dragRef.current = {
      kind: 'move',
      bubbleId: bubble.id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: bubble.x,
      origY: bubble.y,
      origTailX: bubble.tailTip.x,
      origTailY: bubble.tailTip.y,
      snapshot: state,
      moved: false,
    }
  }

  const startTailDrag = (e: React.PointerEvent, bubble: BubbleItem) => {
    e.stopPropagation()
    dispatch({ type: 'SELECT_BUBBLE', id: bubble.id })
    dragRef.current = {
      kind: 'tail',
      bubbleId: bubble.id,
      snapshot: state,
      moved: false,
    }
  }

  const startResize = (
    e: React.PointerEvent,
    bubble: BubbleItem,
    corner: 'nw' | 'ne' | 'sw' | 'se',
  ) => {
    e.stopPropagation()
    dispatch({ type: 'SELECT_BUBBLE', id: bubble.id })
    dragRef.current = {
      kind: 'resize',
      bubbleId: bubble.id,
      corner,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: bubble.x,
      origY: bubble.y,
      origW: bubble.width,
      origH: bubble.height,
      snapshot: state,
      moved: false,
    }
  }

  const cutoutGeo =
    state.mode === 'discord-cutout'
      ? computeCutoutPaths(state.cutout, canvasW, canvasH)
      : null

  const selectedGeo = selectedBubble
    ? computeBubbleGeometry(selectedBubble, canvasW, canvasH)
    : null
  const editingGeo = editingBubble
    ? computeBubbleGeometry(editingBubble, canvasW, canvasH)
    : null

  const checkerboardStyle = {
    backgroundColor: '#1D1F27',
    backgroundImage:
      'linear-gradient(45deg, #262934 25%, transparent 25%), linear-gradient(-45deg, #262934 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #262934 75%), linear-gradient(-45deg, transparent 75%, #262934 75%)',
    backgroundSize: '20px 20px',
    backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
  }

  const activeMediaSrc =
    state.media.kind === 'image'
      ? state.media.src
      : state.media.kind === 'gif'
        ? (state.media.frames[state.media.currentFrameIndex]?.previewUrl ?? state.media.src)
        : null

  const stageElement = (
    <div
      className={`relative mx-auto flex items-center justify-center overflow-hidden rounded-xl border-[2.5px] shadow-xl transition-colors ${
        dragFileOver
          ? 'border-[var(--accent-cyan)] ring-2 ring-[var(--accent-cyan)]/50'
          : 'border-[var(--stage-ring)]'
      }`}
      style={{
        aspectRatio: `${canvasW} / ${canvasH}`,
        height: compactMobile ? '38vh' : '420px',
        width: 'auto',
        maxWidth: '100%',
        ...(state.mode === 'discord-cutout' && state.discordPreview
          ? { backgroundColor: '#313338' }
          : checkerboardStyle),
      }}
      onDragOver={(e) => {
        e.preventDefault()
        setDragFileOver(true)
      }}
      onDragLeave={() => setDragFileOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragFileOver(false)
        const file = e.dataTransfer.files?.[0]
        if (file) onFileDrop(file)
      }}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${canvasW} ${canvasH}`}
        className="h-full w-full select-none touch-none"
        onPointerDown={() => {
          setEditingId(null)
          dispatch({ type: 'SELECT_BUBBLE', id: null })
        }}
      >
        {cutoutGeo && state.cutout.renderStyle === 'cutout' ? (
          <defs>
            <mask id={maskId}>
              <rect x="0" y="0" width={canvasW} height={canvasH} fill="#FFFFFF" />
              {cutoutGeo.topPath ? <path d={cutoutGeo.topPath} fill="#000000" /> : null}
              {cutoutGeo.bottomPath ? <path d={cutoutGeo.bottomPath} fill="#000000" /> : null}
            </mask>
          </defs>
        ) : null}

        {activeMediaSrc ? (
          <image
            href={activeMediaSrc}
            x="0"
            y="0"
            width={canvasW}
            height={canvasH}
            preserveAspectRatio="none"
            mask={
              cutoutGeo && state.cutout.renderStyle === 'cutout'
                ? `url(#${maskId})`
                : undefined
            }
          />
        ) : null}

        {cutoutGeo && state.cutout.renderStyle === 'classic' ? (
          <g pointerEvents="none">
            {cutoutGeo.topPath ? <path d={cutoutGeo.topPath} fill="#FFFFFF" /> : null}
            {cutoutGeo.bottomPath ? <path d={cutoutGeo.bottomPath} fill="#FFFFFF" /> : null}
            {cutoutGeo.topStrokePath ? (
              <path
                d={cutoutGeo.topStrokePath}
                fill="none"
                stroke="#000000"
                strokeWidth={computeCutoutStrokeWidth(state.cutout.depth, canvasW)}
                strokeLinejoin="miter"
                strokeMiterlimit={6}
                strokeLinecap="butt"
              />
            ) : null}
            {cutoutGeo.bottomStrokePath ? (
              <path
                d={cutoutGeo.bottomStrokePath}
                fill="none"
                stroke="#000000"
                strokeWidth={computeCutoutStrokeWidth(state.cutout.depth, canvasW)}
                strokeLinejoin="miter"
                strokeMiterlimit={6}
                strokeLinecap="butt"
              />
            ) : null}
          </g>
        ) : null}

        {state.mode === 'free-bubbles'
          ? state.bubbles.map((bubble) => {
          const geo = computeBubbleGeometry(bubble, canvasW, canvasH)
          const isEditing = editingId === bubble.id
          const isSelected = state.selectedBubbleId === bubble.id
          const fontMeta = FONT_STACKS[bubble.font]
          const words = (bubble.text || '').split(/\r?\n/)

          return (
            <g
              key={bubble.id}
              opacity={bubble.opacity}
              className="cursor-move"
              onPointerDown={(e) => startMove(e, bubble)}
              onDoubleClick={(e) => {
                e.stopPropagation()
                dispatch({ type: 'SELECT_BUBBLE', id: bubble.id })
                setEditingId(bubble.id)
              }}
            >
              <path
                d={geo.path}
                fill={bubble.bgColor}
                stroke={bubble.strokeWidth > 0 && bubble.borderColor !== 'transparent' ? bubble.borderColor : 'none'}
                strokeWidth={bubble.strokeWidth}
                strokeDasharray={geo.strokeDasharray}
                strokeLinejoin={bubble.style === 'pixel' ? 'miter' : 'round'}
                strokeLinecap={bubble.style === 'pixel' ? 'square' : 'round'}
              />

              {geo.extraCircles.map((circle, idx) => (
                <circle
                  key={idx}
                  cx={circle.cx}
                  cy={circle.cy}
                  r={circle.r}
                  fill={bubble.bgColor}
                  stroke={bubble.strokeWidth > 0 && bubble.borderColor !== 'transparent' ? bubble.borderColor : 'none'}
                  strokeWidth={bubble.strokeWidth}
                />
              ))}

              {!isEditing ? (
                <foreignObject
                  x={geo.textBox.x}
                  y={geo.textBox.y}
                  width={geo.textBox.width}
                  height={geo.textBox.height}
                  className="pointer-events-none"
                >
                  <div
                    className="flex h-full w-full items-center justify-center overflow-hidden text-center leading-[1.18] break-words"
                    style={{
                      fontFamily: fontMeta.family,
                      fontWeight: fontMeta.weight,
                      fontSize: `${Math.round(bubble.fontSize * (fontMeta.fontSizeScale ?? 1))}px`,
                      color: bubble.textColor,
                      WebkitTextStroke:
                        bubble.font === 'meme' && bubble.textColor.toUpperCase() === '#FFFFFF'
                          ? `${Math.max(1, Math.round(bubble.fontSize * 0.06))}px #111827`
                          : undefined,
                    }}
                  >
                    <div className="w-full px-1">
                      {words.map((line, i) => (
                        <div key={i}>{line || '\u00A0'}</div>
                      ))}
                    </div>
                  </div>
                </foreignObject>
              ) : null}

              {isSelected ? (
                <g>
                  <rect
                    x={geo.box.x}
                    y={geo.box.y}
                    width={geo.box.width}
                    height={geo.box.height}
                    fill="none"
                    stroke="#00E5FF"
                    strokeWidth={2}
                    strokeDasharray="5 4"
                    pointerEvents="none"
                  />

                  {(['nw', 'ne', 'sw', 'se'] as const).map((corner) => {
                    const hx =
                      corner === 'nw' || corner === 'sw'
                        ? geo.box.x
                        : geo.box.x + geo.box.width
                    const hy =
                      corner === 'nw' || corner === 'ne'
                        ? geo.box.y
                        : geo.box.y + geo.box.height
                    return (
                      <rect
                        key={corner}
                        x={hx - 6}
                        y={hy - 6}
                        width={12}
                        height={12}
                        rx={2.5}
                        fill="#FFFFFF"
                        stroke="#00E5FF"
                        strokeWidth={2.2}
                        className={
                          corner === 'nw' || corner === 'se'
                            ? 'cursor-nwse-resize'
                            : 'cursor-nesw-resize'
                        }
                        onPointerDown={(e) => startResize(e, bubble, corner)}
                      />
                    )
                  })}

                  {bubble.showTail && bubble.style !== 'caption' ? (
                    <g>
                      <line
                        x1={geo.box.x + geo.box.width / 2}
                        y1={geo.box.y + geo.box.height / 2}
                        x2={geo.tailPoint.x}
                        y2={geo.tailPoint.y}
                        stroke="#00E5FF"
                        strokeWidth={1.8}
                        strokeDasharray="4 3"
                        opacity={0.8}
                        pointerEvents="none"
                      />
                      <circle
                        cx={geo.tailPoint.x}
                        cy={geo.tailPoint.y}
                        r={10}
                        fill="#00E5FF"
                        stroke="#0B0C10"
                        strokeWidth={2.6}
                        className="cursor-grab active:cursor-grabbing"
                        aria-label="Drag bubble tail tip"
                        onPointerDown={(e) => startTailDrag(e, bubble)}
                      />
                    </g>
                  ) : null}
                </g>
              ) : null}
            </g>
          )
        })
          : null}
      </svg>

      {/* Inline transparent textarea when double-clicking a bubble */}
      {state.mode === 'free-bubbles' && editingBubble && editingGeo ? (
        <textarea
          ref={textareaRef}
          aria-label="Edit bubble text"
          value={editingBubble.text}
          onChange={(e) =>
            dispatch({
              type: 'UPDATE_BUBBLE',
              id: editingBubble.id,
              patch: { text: e.target.value },
              commitHistory: false,
            })
          }
          onBlur={() => setEditingId(null)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setEditingId(null)
            }
          }}
          style={{
            position: 'absolute',
            left: `${(editingGeo.textBox.x / canvasW) * 100}%`,
            top: `${(editingGeo.textBox.y / canvasH) * 100}%`,
            width: `${(editingGeo.textBox.width / canvasW) * 100}%`,
            height: `${(editingGeo.textBox.height / canvasH) * 100}%`,
            fontFamily: FONT_STACKS[editingBubble.font].family,
            fontWeight: FONT_STACKS[editingBubble.font].weight,
            fontSize: `${Math.max(11, Math.round(editingBubble.fontSize * (FONT_STACKS[editingBubble.font].fontSizeScale ?? 1) * 0.62))}px`,
            color: editingBubble.textColor,
          }}
          className="resize-none rounded bg-transparent p-1 text-center leading-tight outline-none ring-2 ring-[#00E5FF]"
        />
      ) : null}

      {/* Floating selection micro-bar */}
      {state.mode === 'free-bubbles' && selectedBubble && selectedGeo && !editingId ? (
        <div
          className="absolute z-20 flex items-center gap-1 rounded-full border-2 border-[#2E3345] bg-[#121318]/95 px-2 py-1 text-xs text-white shadow-xl backdrop-blur"
          style={{
            left: `${clamp(((selectedGeo.box.x + selectedGeo.box.width / 2) / canvasW) * 100, 22, 78)}%`,
            top: `${clamp((selectedGeo.box.y / canvasH) * 100 - 8, 2, 86)}%`,
            transform: 'translate(-50%, 0)',
          }}
          onPointerDown={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            title="Edit text"
            onClick={() => setEditingId(selectedBubble.id)}
            className="rounded-full p-1 text-white/90 hover:bg-white/10 hover:text-[#B8FF01] transition-colors cursor-pointer"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            title="Duplicate bubble"
            disabled={state.bubbles.length >= MAX_BUBBLES}
            onClick={() => dispatch({ type: 'DUPLICATE_BUBBLE', id: selectedBubble.id })}
            className="rounded-full p-1 text-white/90 hover:bg-white/10 hover:text-[#B8FF01] transition-colors cursor-pointer disabled:opacity-35"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            title="Flip tail horizontally"
            onClick={() =>
              dispatch({ type: 'FLIP_BUBBLE_HORIZONTAL', id: selectedBubble.id })
            }
            className="rounded-full p-1 text-white/90 hover:bg-white/10 hover:text-[#B8FF01] transition-colors cursor-pointer"
          >
            <FlipHorizontal2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            title="Bring to front"
            onClick={() =>
              dispatch({
                type: 'REORDER_BUBBLE',
                id: selectedBubble.id,
                direction: 'front',
              })
            }
            className="rounded-full p-1 text-white/90 hover:bg-white/10 hover:text-[#B8FF01] transition-colors cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            title="Send to back"
            onClick={() =>
              dispatch({
                type: 'REORDER_BUBBLE',
                id: selectedBubble.id,
                direction: 'back',
              })
            }
            className="rounded-full p-1 text-white/90 hover:bg-white/10 hover:text-[#B8FF01] transition-colors cursor-pointer"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            title="Delete bubble"
            onClick={() => dispatch({ type: 'DELETE_BUBBLE', id: selectedBubble.id })}
            className="rounded-full p-1 text-[#FF3D8B] hover:bg-[#FF3D8B]/20 transition-colors cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}
    </div>
  )

  if (state.mode !== 'discord-cutout' || !state.discordPreview) {
    return stageElement
  }

  return (
    <div className="w-full rounded-xl border-2 border-[#2E3345] bg-[#313338] p-3 text-left shadow-inner">
      <div className="mb-2 flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent-discord)] text-xs font-bold text-white">
          SM
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-semibold text-white">SpeechMeme User</span>
          <span className="text-[11px] text-zinc-400">Today at 4:20 PM</span>
        </div>
      </div>
      <div className="pl-10">{stageElement}</div>
    </div>
  )
}
