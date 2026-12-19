import {
  computeBubbleGeometry,
  computeContentBoundingBox,
  computeCutoutPaths,
} from './svgGeometry'
import { FONT_STACKS, type BubbleItem, type StudioDocumentState } from './types'

export interface RenderOptions {
  targetWidth?: number
  targetHeight?: number
  maxSidePx?: number
}

export function wrapTextLines(
  text: string,
  maxWidth: number,
  measureWidth: (segment: string) => number,
): string[] {
  const rawParagraphs = (text || '').split(/\r?\n/)
  const lines: string[] = []
  const safeMaxWidth = Math.max(24, maxWidth)

  for (const paragraph of rawParagraphs) {
    if (paragraph.trim() === '') {
      lines.push('')
      continue
    }

    const words = paragraph.split(/\s+/)
    let currentLine = ''

    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word
      if (measureWidth(candidate) <= safeMaxWidth) {
        currentLine = candidate
        continue
      }

      if (currentLine) {
        lines.push(currentLine)
        currentLine = ''
      }

      if (measureWidth(word) <= safeMaxWidth) {
        currentLine = word
      } else {
        // Hard-break a single extra-long word
        let chunk = ''
        for (const ch of word) {
          if (measureWidth(chunk + ch) > safeMaxWidth && chunk) {
            lines.push(chunk)
            chunk = ch
          } else {
            chunk += ch
          }
        }
        currentLine = chunk
      }
    }

    if (currentLine) {
      lines.push(currentLine)
    }
  }

  return lines.length > 0 ? lines : ['']
}

function drawBubbleOnContext(
  ctx: CanvasRenderingContext2D,
  bubble: BubbleItem,
  canvasW: number,
  canvasH: number,
): void {
  const geo = computeBubbleGeometry(bubble, canvasW, canvasH)
  const scaleFactor = canvasW / 800
  const scaledStroke = Math.max(1.5, bubble.strokeWidth * scaleFactor)

  ctx.save()
  ctx.globalAlpha = bubble.opacity

  if (typeof Path2D !== 'undefined') {
    const path2d = new Path2D(geo.path)
    ctx.fillStyle = bubble.bgColor
    ctx.fill(path2d)

    ctx.lineWidth = scaledStroke
    ctx.strokeStyle = bubble.borderColor
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    if (geo.strokeDasharray) {
      ctx.setLineDash([9 * scaleFactor, 6 * scaleFactor])
    }
    ctx.stroke(path2d)
    ctx.setLineDash([])

    for (const c of geo.extraCircles) {
      ctx.beginPath()
      ctx.arc(c.cx, c.cy, c.r, 0, Math.PI * 2)
      ctx.fillStyle = bubble.bgColor
      ctx.fill()
      ctx.strokeStyle = bubble.borderColor
      ctx.lineWidth = scaledStroke
      ctx.stroke()
    }
  }

  const trimmed = bubble.text.trim()
  if (trimmed.length > 0) {
    const fontMeta = FONT_STACKS[bubble.font]
    let fontSize = Math.max(12, Math.round(bubble.fontSize * scaleFactor))
    const padX = Math.max(8, geo.textBox.width * 0.06)
    const availW = Math.max(24, geo.textBox.width - padX * 2)
    const availH = Math.max(20, geo.textBox.height)

    let lines: string[] = []
    let lineHeight = fontSize * 1.18

    // Auto-fit font size down if text overflows vertically
    for (let attempt = 0; attempt < 10; attempt++) {
      ctx.font = `${fontMeta.weight} ${fontSize}px ${fontMeta.family}`
      lines = wrapTextLines(bubble.text, availW, (seg) => ctx.measureText(seg).width)
      lineHeight = fontSize * 1.18
      if (lines.length * lineHeight <= availH || fontSize <= 11) {
        break
      }
      fontSize = Math.max(11, Math.floor(fontSize * 0.88))
    }

    ctx.font = `${fontMeta.weight} ${fontSize}px ${fontMeta.family}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'

    const totalTextH = lines.length * lineHeight
    const startY = geo.textBox.y + geo.textBox.height / 2 - totalTextH / 2 + lineHeight / 2
    const centerX = geo.textBox.x + geo.textBox.width / 2

    lines.forEach((line, idx) => {
      const y = startY + idx * lineHeight
      if (bubble.font === 'meme' && bubble.textColor.toUpperCase() === '#FFFFFF') {
        ctx.lineWidth = Math.max(2, fontSize * 0.14)
        ctx.strokeStyle = '#111827'
        ctx.lineJoin = 'round'
        ctx.strokeText(line, centerX, y)
      }
      ctx.fillStyle = bubble.textColor
      ctx.fillText(line, centerX, y)
    })
  }

  ctx.restore()
}

export function renderCompositionToCanvas(
  state: StudioDocumentState,
  bgSource: CanvasImageSource | null,
  options: RenderOptions = {},
): HTMLCanvasElement {
  const baseW = options.targetWidth ?? state.media.width ?? 800
  const baseH = options.targetHeight ?? state.media.height ?? 600
  const maxSide = options.maxSidePx ?? 2048
  const scaleDown = Math.min(1, maxSide / Math.max(1, baseW, baseH))
  const width = Math.max(1, Math.round(baseW * scaleDown))
  const height = Math.max(1, Math.round(baseH * scaleDown))

  const fullCanvas = document.createElement('canvas')
  fullCanvas.width = width
  fullCanvas.height = height
  const ctx = fullCanvas.getContext('2d')
  if (!ctx) {
    throw new Error('Could not create 2D canvas context')
  }

  ctx.clearRect(0, 0, width, height)

  if (bgSource && state.media.kind !== 'transparent') {
    ctx.drawImage(bgSource, 0, 0, width, height)
  }

  if (state.mode === 'discord-cutout' && typeof Path2D !== 'undefined') {
    const cutoutGeo = computeCutoutPaths(state.cutout, width, height)
    const paths = [cutoutGeo.topPath, cutoutGeo.bottomPath].filter(Boolean) as string[]
    const strokes = [cutoutGeo.topStrokePath, cutoutGeo.bottomStrokePath].filter(Boolean) as string[]

    if (state.cutout.renderStyle === 'cutout') {
      ctx.save()
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = '#000000'
      for (const p of paths) {
        ctx.fill(new Path2D(p))
      }
      ctx.restore()
    } else {
      ctx.save()
      ctx.fillStyle = '#FFFFFF'
      ctx.strokeStyle = '#111827'
      ctx.lineWidth = Math.max(2, Math.round((width / 800) * 4))
      ctx.lineJoin = 'round'
      for (const p of paths) {
        ctx.fill(new Path2D(p))
      }
      for (const s of strokes) {
        ctx.stroke(new Path2D(s))
      }
      ctx.restore()
    }
  }

  if (state.mode === 'free-bubbles') {
    for (const bubble of state.bubbles) {
      drawBubbleOnContext(ctx, bubble, width, height)
    }
  }

  // Tightly crop transparent sticker exports around actual bubble bounds
  if (
    state.media.kind === 'transparent' &&
    state.mode === 'free-bubbles' &&
    state.bubbles.length > 0
  ) {
    const bbox = computeContentBoundingBox(state.bubbles, width, height, 16)
    const cropped = document.createElement('canvas')
    cropped.width = bbox.width
    cropped.height = bbox.height
    const cropCtx = cropped.getContext('2d')
    if (cropCtx) {
      cropCtx.drawImage(
        fullCanvas,
        bbox.x,
        bbox.y,
        bbox.width,
        bbox.height,
        0,
        0,
        bbox.width,
        bbox.height,
      )
      return cropped
    }
  }

  return fullCanvas
}
