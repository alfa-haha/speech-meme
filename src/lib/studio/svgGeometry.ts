import type { BubbleItem, CutoutConfig } from './types'

export interface SvgCircle {
  cx: number
  cy: number
  r: number
}

export interface BoundingBox {
  x: number
  y: number
  width: number
  height: number
}

export interface BubbleGeometry {
  path: string
  extraCircles: SvgCircle[]
  strokeDasharray?: string
  textBox: BoundingBox
  box: BoundingBox
  tailPoint: { x: number; y: number }
}

export interface CutoutGeometry {
  topPath: string | null
  bottomPath: string | null
  topStrokePath: string | null
  bottomStrokePath: string | null
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

function fmt(n: number): string {
  return Number.isFinite(n) ? n.toFixed(2) : '0'
}

type EdgeSide = 'top' | 'right' | 'bottom' | 'left'

function resolveTailEdge(
  cx: number,
  cy: number,
  bw: number,
  bh: number,
  tx: number,
  ty: number,
): { side: EdgeSide; isOutside: boolean } {
  const dx = (tx - cx) / Math.max(1, bw / 2)
  const dy = (ty - cy) / Math.max(1, bh / 2)
  const isOutside = Math.abs(dx) > 1.02 || Math.abs(dy) > 1.02

  if (Math.abs(dy) >= Math.abs(dx)) {
    return { side: dy >= 0 ? 'bottom' : 'top', isOutside }
  }
  return { side: dx >= 0 ? 'right' : 'left', isOutside }
}

function buildRoundedRectWithTailPath(
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  tx: number,
  ty: number,
  showTail: boolean,
  curvedTail = false,
): string {
  const radius = clamp(r, 0, Math.min(w, h) / 2 - 2)
  const cx = x + w / 2
  const cy = y + h / 2
  const { side, isOutside } = resolveTailEdge(cx, cy, w, h, tx, ty)
  const activeTail = showTail && isOutside

  const tailHalfSpan = clamp(Math.min(w, h) * 0.14, 10, 24)
  const commands: string[] = []

  commands.push(`M ${fmt(x + radius)} ${fmt(y)}`)

  // Top edge (left -> right)
  if (activeTail && side === 'top') {
    const anchor = clamp(tx, x + radius + tailHalfSpan, x + w - radius - tailHalfSpan)
    const p1 = anchor - tailHalfSpan
    const p2 = anchor + tailHalfSpan
    commands.push(`L ${fmt(p1)} ${fmt(y)}`)
    if (curvedTail) {
      commands.push(`Q ${fmt(p1)} ${fmt((y + ty) / 2)} ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`Q ${fmt(p2)} ${fmt((y + ty) / 2)} ${fmt(p2)} ${fmt(y)}`)
    } else {
      commands.push(`L ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`L ${fmt(p2)} ${fmt(y)}`)
    }
  }
  commands.push(`L ${fmt(x + w - radius)} ${fmt(y)}`)
  commands.push(`Q ${fmt(x + w)} ${fmt(y)} ${fmt(x + w)} ${fmt(y + radius)}`)

  // Right edge (top -> bottom)
  if (activeTail && side === 'right') {
    const anchor = clamp(ty, y + radius + tailHalfSpan, y + h - radius - tailHalfSpan)
    const p1 = anchor - tailHalfSpan
    const p2 = anchor + tailHalfSpan
    commands.push(`L ${fmt(x + w)} ${fmt(p1)}`)
    if (curvedTail) {
      commands.push(`Q ${fmt((x + w + tx) / 2)} ${fmt(p1)} ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`Q ${fmt((x + w + tx) / 2)} ${fmt(p2)} ${fmt(x + w)} ${fmt(p2)}`)
    } else {
      commands.push(`L ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`L ${fmt(x + w)} ${fmt(p2)}`)
    }
  }
  commands.push(`L ${fmt(x + w)} ${fmt(y + h - radius)}`)
  commands.push(`Q ${fmt(x + w)} ${fmt(y + h)} ${fmt(x + w - radius)} ${fmt(y + h)}`)

  // Bottom edge (right -> left)
  if (activeTail && side === 'bottom') {
    const anchor = clamp(tx, x + radius + tailHalfSpan, x + w - radius - tailHalfSpan)
    const pRight = anchor + tailHalfSpan
    const pLeft = anchor - tailHalfSpan
    commands.push(`L ${fmt(pRight)} ${fmt(y + h)}`)
    if (curvedTail) {
      commands.push(`Q ${fmt(pRight)} ${fmt((y + h + ty) / 2)} ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`Q ${fmt(pLeft)} ${fmt((y + h + ty) / 2)} ${fmt(pLeft)} ${fmt(y + h)}`)
    } else {
      commands.push(`L ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`L ${fmt(pLeft)} ${fmt(y + h)}`)
    }
  }
  commands.push(`L ${fmt(x + radius)} ${fmt(y + h)}`)
  commands.push(`Q ${fmt(x)} ${fmt(y + h)} ${fmt(x)} ${fmt(y + h - radius)}`)

  // Left edge (bottom -> top)
  if (activeTail && side === 'left') {
    const anchor = clamp(ty, y + radius + tailHalfSpan, y + h - radius - tailHalfSpan)
    const pBottom = anchor + tailHalfSpan
    const pTop = anchor - tailHalfSpan
    commands.push(`L ${fmt(x)} ${fmt(pBottom)}`)
    if (curvedTail) {
      commands.push(`Q ${fmt((x + tx) / 2)} ${fmt(pBottom)} ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`Q ${fmt((x + tx) / 2)} ${fmt(pTop)} ${fmt(x)} ${fmt(pTop)}`)
    } else {
      commands.push(`L ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`L ${fmt(x)} ${fmt(pTop)}`)
    }
  }
  commands.push(`L ${fmt(x)} ${fmt(y + radius)}`)
  commands.push(`Q ${fmt(x)} ${fmt(y)} ${fmt(x + radius)} ${fmt(y)}`)
  commands.push('Z')

  return commands.join(' ')
}

function buildThoughtCloudPath(
  x: number,
  y: number,
  w: number,
  h: number,
): string {
  const cx = x + w / 2
  const cy = y + h / 2
  const rx = w / 2
  const ry = h / 2
  const lobes = 12
  const points: Array<{ px: number; py: number; ctrlX: number; ctrlY: number }> = []

  for (let i = 0; i < lobes; i++) {
    const a1 = (i / lobes) * Math.PI * 2
    const a2 = ((i + 1) / lobes) * Math.PI * 2
    const aMid = (a1 + a2) / 2
    const px = cx + rx * 0.92 * Math.cos(a2)
    const py = cy + ry * 0.92 * Math.sin(a2)
    const ctrlX = cx + rx * 1.15 * Math.cos(aMid)
    const ctrlY = cy + ry * 1.18 * Math.sin(aMid)
    points.push({ px, py, ctrlX, ctrlY })
  }

  const startX = cx + rx * 0.92
  const startY = cy
  const parts = [`M ${fmt(startX)} ${fmt(startY)}`]
  for (const pt of points) {
    parts.push(`Q ${fmt(pt.ctrlX)} ${fmt(pt.ctrlY)} ${fmt(pt.px)} ${fmt(pt.py)}`)
  }
  parts.push('Z')
  return parts.join(' ')
}

function buildThoughtDots(
  cx: number,
  cy: number,
  w: number,
  h: number,
  tx: number,
  ty: number,
): SvgCircle[] {
  const dx = tx - cx
  const dy = ty - cy
  const dist = Math.hypot(dx, dy)
  if (dist < 1) return []

  const ux = dx / dist
  const uy = dy / dist
  // Approximate boundary radius along direction (ux, uy)
  const boundaryDist = 1 / Math.hypot(ux / Math.max(1, w / 2), uy / Math.max(1, h / 2))
  if (dist <= boundaryDist * 1.05) return []

  const baseScale = clamp(Math.min(w, h) / 140, 0.7, 1.4)
  const radii = [9 * baseScale, 6 * baseScale, 3.6 * baseScale]
  const tFractions = [0.24, 0.56, 0.86]
  const startDist = boundaryDist + 10 * baseScale
  const availableSpan = Math.max(18, dist - startDist)

  return radii.map((r, idx) => {
    const d = startDist + availableSpan * tFractions[idx]
    return {
      cx: cx + ux * d,
      cy: cy + uy * d,
      r,
    }
  })
}

function buildShoutPath(
  x: number,
  y: number,
  w: number,
  h: number,
  tx: number,
  ty: number,
  showTail: boolean,
): string {
  const cx = x + w / 2
  const cy = y + h / 2
  const rx = w / 2
  const ry = h / 2
  const totalPoints = 28 // 14 outer spikes, 14 inner valleys
  const targetAngle = Math.atan2(ty - cy, tx - cx)
  const distToTip = Math.hypot(tx - cx, ty - cy)
  const boundaryDist = Math.hypot(rx * Math.cos(targetAngle), ry * Math.sin(targetAngle))
  const extendTail = showTail && distToTip > boundaryDist * 1.05

  let bestSpikeIdx = -1
  if (extendTail) {
    let minDiff = Infinity
    for (let i = 0; i < totalPoints; i += 2) {
      const a = (i / totalPoints) * Math.PI * 2
      let diff = Math.abs(a - targetAngle)
      if (diff > Math.PI) diff = Math.PI * 2 - diff
      if (diff < minDiff) {
        minDiff = diff
        bestSpikeIdx = i
      }
    }
  }

  const pts: string[] = []
  for (let i = 0; i < totalPoints; i++) {
    if (i === bestSpikeIdx) {
      pts.push(`${i === 0 ? 'M' : 'L'} ${fmt(tx)} ${fmt(ty)}`)
      continue
    }
    const a = (i / totalPoints) * Math.PI * 2
    const isOuter = i % 2 === 0
    const mult = isOuter ? (i % 4 === 0 ? 1.06 : 0.98) : 0.78
    const px = cx + rx * mult * Math.cos(a)
    const py = cy + ry * mult * Math.sin(a)
    pts.push(`${i === 0 ? 'M' : 'L'} ${fmt(px)} ${fmt(py)}`)
  }
  pts.push('Z')
  return pts.join(' ')
}

function buildPixelPath(
  x: number,
  y: number,
  w: number,
  h: number,
  tx: number,
  ty: number,
  showTail: boolean,
): string {
  const step = Math.round(clamp(Math.min(w, h) * 0.065, 5, 10))
  const cx = x + w / 2
  const cy = y + h / 2
  const { side, isOutside } = resolveTailEdge(cx, cy, w, h, tx, ty)
  const activeTail = showTail && isOutside
  const tailHalf = step * 2

  const parts: string[] = [
    `M ${fmt(x + step * 2)} ${fmt(y)}`,
  ]

  // Top
  if (activeTail && side === 'top') {
    const anchor = Math.round(clamp(tx, x + step * 4, x + w - step * 4))
    parts.push(`L ${fmt(anchor - tailHalf)} ${fmt(y)}`)
    parts.push(`L ${fmt(anchor - tailHalf)} ${fmt(y - step)}`)
    parts.push(`L ${fmt(tx)} ${fmt(y - step)}`)
    parts.push(`L ${fmt(tx)} ${fmt(ty)}`)
    parts.push(`L ${fmt(anchor + step)} ${fmt(ty)}`)
    parts.push(`L ${fmt(anchor + step)} ${fmt(y)}`)
  }
  parts.push(`L ${fmt(x + w - step * 2)} ${fmt(y)}`)
  parts.push(`L ${fmt(x + w - step * 2)} ${fmt(y + step)}`)
  parts.push(`L ${fmt(x + w - step)} ${fmt(y + step)}`)
  parts.push(`L ${fmt(x + w - step)} ${fmt(y + step * 2)}`)
  parts.push(`L ${fmt(x + w)} ${fmt(y + step * 2)}`)

  // Right
  if (activeTail && side === 'right') {
    const anchor = Math.round(clamp(ty, y + step * 4, y + h - step * 4))
    parts.push(`L ${fmt(x + w)} ${fmt(anchor - tailHalf)}`)
    parts.push(`L ${fmt(tx)} ${fmt(ty)}`)
    parts.push(`L ${fmt(x + w)} ${fmt(anchor + tailHalf)}`)
  }
  parts.push(`L ${fmt(x + w)} ${fmt(y + h - step * 2)}`)
  parts.push(`L ${fmt(x + w - step)} ${fmt(y + h - step * 2)}`)
  parts.push(`L ${fmt(x + w - step)} ${fmt(y + h - step)}`)
  parts.push(`L ${fmt(x + w - step * 2)} ${fmt(y + h - step)}`)
  parts.push(`L ${fmt(x + w - step * 2)} ${fmt(y + h)}`)

  // Bottom
  if (activeTail && side === 'bottom') {
    const anchor = Math.round(clamp(tx, x + step * 4, x + w - step * 4))
    parts.push(`L ${fmt(anchor + tailHalf)} ${fmt(y + h)}`)
    parts.push(`L ${fmt(anchor + tailHalf)} ${fmt(y + h + step)}`)
    parts.push(`L ${fmt(tx)} ${fmt(y + h + step)}`)
    parts.push(`L ${fmt(tx)} ${fmt(ty)}`)
    parts.push(`L ${fmt(anchor - step)} ${fmt(ty)}`)
    parts.push(`L ${fmt(anchor - step)} ${fmt(y + h)}`)
  }
  parts.push(`L ${fmt(x + step * 2)} ${fmt(y + h)}`)
  parts.push(`L ${fmt(x + step * 2)} ${fmt(y + h - step)}`)
  parts.push(`L ${fmt(x + step)} ${fmt(y + h - step)}`)
  parts.push(`L ${fmt(x + step)} ${fmt(y + h - step * 2)}`)
  parts.push(`L ${fmt(x)} ${fmt(y + h - step * 2)}`)

  // Left
  if (activeTail && side === 'left') {
    const anchor = Math.round(clamp(ty, y + step * 4, y + h - step * 4))
    parts.push(`L ${fmt(x)} ${fmt(anchor + tailHalf)}`)
    parts.push(`L ${fmt(tx)} ${fmt(ty)}`)
    parts.push(`L ${fmt(x)} ${fmt(anchor - tailHalf)}`)
  }
  parts.push(`L ${fmt(x)} ${fmt(y + step * 2)}`)
  parts.push(`L ${fmt(x + step)} ${fmt(y + step * 2)}`)
  parts.push(`L ${fmt(x + step)} ${fmt(y + step)}`)
  parts.push(`L ${fmt(x + step * 2)} ${fmt(y + step)}`)
  parts.push('Z')

  return parts.join(' ')
}

export function computeBubbleGeometry(
  bubble: BubbleItem,
  canvasW: number,
  canvasH: number,
): BubbleGeometry {
  const w = clamp((bubble.width / 100) * canvasW, 48, canvasW * 0.96)
  const h = clamp((bubble.height / 100) * canvasH, 36, canvasH * 0.96)
  const cx = (bubble.x / 100) * canvasW
  const cy = (bubble.y / 100) * canvasH
  const x = cx - w / 2
  const y = cy - h / 2

  const tx = (bubble.tailTip.x / 100) * canvasW
  const ty = (bubble.tailTip.y / 100) * canvasH

  const box: BoundingBox = { x, y, width: w, height: h }
  let path = ''
  let extraCircles: SvgCircle[] = []
  let strokeDasharray: string | undefined
  let textBox: BoundingBox = {
    x: x + w * 0.1,
    y: y + h * 0.12,
    width: w * 0.8,
    height: h * 0.76,
  }

  switch (bubble.style) {
    case 'thought': {
      path = buildThoughtCloudPath(x, y, w, h)
      extraCircles = bubble.showTail ? buildThoughtDots(cx, cy, w, h, tx, ty) : []
      textBox = {
        x: x + w * 0.16,
        y: y + h * 0.18,
        width: w * 0.68,
        height: h * 0.64,
      }
      break
    }
    case 'shout': {
      path = buildShoutPath(x, y, w, h, tx, ty, bubble.showTail)
      textBox = {
        x: x + w * 0.2,
        y: y + h * 0.22,
        width: w * 0.6,
        height: h * 0.56,
      }
      break
    }
    case 'manga': {
      path = buildRoundedRectWithTailPath(x, y, w, h, 4, tx, ty, bubble.showTail, false)
      textBox = {
        x: x + w * 0.09,
        y: y + h * 0.1,
        width: w * 0.82,
        height: h * 0.8,
      }
      break
    }
    case 'whisper': {
      path = buildRoundedRectWithTailPath(x, y, w, h, 20, tx, ty, bubble.showTail, false)
      strokeDasharray = '9 6'
      break
    }
    case 'chat-blue': {
      const r = Math.min(24, w * 0.2, h * 0.35)
      path = buildRoundedRectWithTailPath(x, y, w, h, r, tx, ty, bubble.showTail, true)
      break
    }
    case 'pixel': {
      path = buildPixelPath(x, y, w, h, tx, ty, bubble.showTail)
      textBox = {
        x: x + w * 0.12,
        y: y + h * 0.14,
        width: w * 0.76,
        height: h * 0.72,
      }
      break
    }
    case 'caption': {
      path = buildRoundedRectWithTailPath(x, y, w, h, 10, tx, ty, false, false)
      textBox = {
        x: x + w * 0.08,
        y: y + h * 0.1,
        width: w * 0.84,
        height: h * 0.8,
      }
      break
    }
    case 'classic':
    default: {
      const r = Math.min(26, w * 0.22, h * 0.32)
      path = buildRoundedRectWithTailPath(x, y, w, h, r, tx, ty, bubble.showTail, false)
      break
    }
  }

  return {
    path,
    extraCircles,
    strokeDasharray,
    textBox,
    box,
    tailPoint: { x: tx, y: ty },
  }
}

export function computeCutoutPaths(
  config: CutoutConfig,
  canvasW: number,
  canvasH: number,
): CutoutGeometry {
  const depthRatio =
    config.depth === 'slim' ? 0.08 : config.depth === 'big' ? 0.19 : 0.13
  const barH = Math.round(canvasH * depthRatio)
  const tailLen = Math.round(barH * 1.15)
  const tailHalfW = Math.round(clamp(canvasW * 0.065, 22, 56))
  const tailCenterX =
    config.tailAlign === 'left'
      ? Math.round(canvasW * 0.26)
      : config.tailAlign === 'right'
        ? Math.round(canvasW * 0.74)
        : Math.round(canvasW * 0.5)
  const tailTipX =
    config.tailAlign === 'left'
      ? tailCenterX - Math.round(tailHalfW * 0.45)
      : config.tailAlign === 'right'
        ? tailCenterX + Math.round(tailHalfW * 0.45)
        : tailCenterX

  const buildEdgeCutout = (isBottom: boolean): { fill: string; stroke: string } => {
    const baseEdgeY = isBottom ? canvasH - barH : barH
    const tipY = isBottom ? canvasH - barH - tailLen : barH + tailLen
    const outerY = isBottom ? canvasH : 0

    const pLeft = clamp(tailCenterX - tailHalfW, 12, canvasW - 12)
    const pRight = clamp(tailCenterX + tailHalfW, 12, canvasW - 12)

    let innerCurve: string
    if (config.shape === 'rounded') {
      const archDip = isBottom ? -Math.round(barH * 0.35) : Math.round(barH * 0.35)
      const curveControlY = baseEdgeY + archDip
      const ctrlTailY = (baseEdgeY + tipY) / 2
      innerCurve = [
        `M 0 ${fmt(baseEdgeY)}`,
        `Q ${fmt(pLeft * 0.5)} ${fmt(curveControlY)} ${fmt(pLeft)} ${fmt(baseEdgeY)}`,
        `Q ${fmt(pLeft)} ${fmt(ctrlTailY)} ${fmt(tailTipX)} ${fmt(tipY)}`,
        `Q ${fmt(pRight)} ${fmt(ctrlTailY)} ${fmt(pRight)} ${fmt(baseEdgeY)}`,
        `Q ${fmt((pRight + canvasW) / 2)} ${fmt(curveControlY)} ${fmt(canvasW)} ${fmt(baseEdgeY)}`,
      ].join(' ')
    } else {
      innerCurve = [
        `M 0 ${fmt(baseEdgeY)}`,
        `L ${fmt(pLeft)} ${fmt(baseEdgeY)}`,
        `L ${fmt(tailTipX)} ${fmt(tipY)}`,
        `L ${fmt(pRight)} ${fmt(baseEdgeY)}`,
        `L ${fmt(canvasW)} ${fmt(baseEdgeY)}`,
      ].join(' ')
    }

    const fill = `${innerCurve} L ${fmt(canvasW)} ${fmt(outerY)} L 0 ${fmt(outerY)} Z`
    return { fill, stroke: innerCurve }
  }

  const hasTop = config.position === 'top' || config.position === 'both'
  const hasBottom = config.position === 'bottom' || config.position === 'both'

  const top = hasTop ? buildEdgeCutout(false) : null
  const bottom = hasBottom ? buildEdgeCutout(true) : null

  return {
    topPath: top?.fill ?? null,
    bottomPath: bottom?.fill ?? null,
    topStrokePath: top?.stroke ?? null,
    bottomStrokePath: bottom?.stroke ?? null,
  }
}

export function computeContentBoundingBox(
  bubbles: BubbleItem[],
  canvasW: number,
  canvasH: number,
  paddingPx = 16,
): BoundingBox {
  if (bubbles.length === 0) {
    return { x: 0, y: 0, width: canvasW, height: canvasH }
  }

  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity

  for (const bubble of bubbles) {
    const geo = computeBubbleGeometry(bubble, canvasW, canvasH)
    const strokePad = bubble.strokeWidth
    minX = Math.min(minX, geo.box.x - strokePad)
    minY = Math.min(minY, geo.box.y - strokePad)
    maxX = Math.max(maxX, geo.box.x + geo.box.width + strokePad)
    maxY = Math.max(maxY, geo.box.y + geo.box.height + strokePad)

    if (bubble.showTail && bubble.style !== 'caption') {
      minX = Math.min(minX, geo.tailPoint.x - strokePad)
      minY = Math.min(minY, geo.tailPoint.y - strokePad)
      maxX = Math.max(maxX, geo.tailPoint.x + strokePad)
      maxY = Math.max(maxY, geo.tailPoint.y + strokePad)
    }

    for (const c of geo.extraCircles) {
      minX = Math.min(minX, c.cx - c.r - strokePad)
      minY = Math.min(minY, c.cy - c.r - strokePad)
      maxX = Math.max(maxX, c.cx + c.r + strokePad)
      maxY = Math.max(maxY, c.cy + c.r + strokePad)
    }
  }

  const x = clamp(Math.floor(minX - paddingPx), 0, canvasW - 1)
  const y = clamp(Math.floor(minY - paddingPx), 0, canvasH - 1)
  const right = clamp(Math.ceil(maxX + paddingPx), x + 1, canvasW)
  const bottom = clamp(Math.ceil(maxY + paddingPx), y + 1, canvasH)

  return {
    x,
    y,
    width: Math.max(1, right - x),
    height: Math.max(1, bottom - y),
  }
}
