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

function buildMangaOvalWithTailPath(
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
  const rx = Math.max(8, w / 2)
  const ry = Math.max(8, h / 2)

  const ndx = (tx - cx) / rx
  const ndy = (ty - cy) / ry
  const normDist = Math.hypot(ndx, ndy)
  const activeTail = showTail && normDist > 1.06

  if (!activeTail) {
    return [
      `M ${fmt(cx - rx)} ${fmt(cy)}`,
      `A ${fmt(rx)} ${fmt(ry)} 0 1 0 ${fmt(cx + rx)} ${fmt(cy)}`,
      `A ${fmt(rx)} ${fmt(ry)} 0 1 0 ${fmt(cx - rx)} ${fmt(cy)}`,
      'Z',
    ].join(' ')
  }

  const targetAngle = Math.atan2(ndy, ndx)
  const halfSpread = clamp(0.19, 0.14, 0.25)
  const a1 = targetAngle - halfSpread
  const a2 = targetAngle + halfSpread

  const p1x = cx + rx * Math.cos(a1)
  const p1y = cy + ry * Math.sin(a1)
  const p2x = cx + rx * Math.cos(a2)
  const p2y = cy + ry * Math.sin(a2)

  // Slight G-pen taper curve on both sides of the manga tail
  const mid1x = (p1x + tx) / 2
  const mid1y = (p1y + ty) / 2
  const mid2x = (p2x + tx) / 2
  const mid2y = (p2y + ty) / 2
  const ux = Math.cos(targetAngle)
  const uy = Math.sin(targetAngle)
  const perpX = -uy
  const perpY = ux
  const pinch = clamp(Math.min(w, h) * 0.04, 3, 9)

  return [
    `M ${fmt(p2x)} ${fmt(p2y)}`,
    `A ${fmt(rx)} ${fmt(ry)} 0 1 1 ${fmt(p1x)} ${fmt(p1y)}`,
    `Q ${fmt(mid1x - perpX * pinch)} ${fmt(mid1y - perpY * pinch)} ${fmt(tx)} ${fmt(ty)}`,
    `Q ${fmt(mid2x + perpX * pinch)} ${fmt(mid2y + perpY * pinch)} ${fmt(p2x)} ${fmt(p2y)}`,
    'Z',
  ].join(' ')
}

function buildChatBubblePath(
  x: number,
  y: number,
  w: number,
  h: number,
  tx: number,
  ty: number,
  showTail: boolean,
): string {
  const r = clamp(Math.min(h / 2, w * 0.24, 36), 12, Math.min(w, h) / 2 - 2)
  const cx = x + w / 2
  const cy = y + h / 2
  const { side, isOutside } = resolveTailEdge(cx, cy, w, h, tx, ty)
  const activeTail = showTail && isOutside

  if (!activeTail) {
    return buildRoundedRectWithTailPath(x, y, w, h, r, tx, ty, false, false)
  }

  // Canonical iMessage-style curved hook tail hugging the bottom corner
  if (side === 'bottom' && ty > y + h + 2) {
    const isRight = tx >= cx
    const hookSpan = clamp(Math.min(w * 0.17, h * 0.55), 22, 48)
    const outerDropY = clamp(y + h - r * 0.72, y + r * 0.5, y + h - 4)
    if (isRight) {
      const innerX = clamp(x + w - Math.max(r * 0.9, hookSpan * 1.2), x + r, x + w - r - 4)
      const tailLen = ty - (y + h)
      const outerCtrlX = x + w
      const outerCtrlY = y + h + tailLen * 0.35
      const innerCtrlX = innerX + hookSpan * 0.48
      const innerCtrlY = y + h + tailLen * 0.72
      return [
        `M ${fmt(x + r)} ${fmt(y)}`,
        `L ${fmt(x + w - r)} ${fmt(y)}`,
        `Q ${fmt(x + w)} ${fmt(y)} ${fmt(x + w)} ${fmt(y + r)}`,
        `L ${fmt(x + w)} ${fmt(outerDropY)}`,
        `Q ${fmt(outerCtrlX)} ${fmt(outerCtrlY)} ${fmt(tx)} ${fmt(ty)}`,
        `Q ${fmt(innerCtrlX)} ${fmt(innerCtrlY)} ${fmt(innerX)} ${fmt(y + h)}`,
        `L ${fmt(x + r)} ${fmt(y + h)}`,
        `Q ${fmt(x)} ${fmt(y + h)} ${fmt(x)} ${fmt(y + h - r)}`,
        `L ${fmt(x)} ${fmt(y + r)}`,
        `Q ${fmt(x)} ${fmt(y)} ${fmt(x + r)} ${fmt(y)}`,
        'Z',
      ].join(' ')
    }
    const innerX = clamp(x + Math.max(r * 0.9, hookSpan * 1.2), x + r + 4, x + w - r)
    const tailLen = ty - (y + h)
    const outerCtrlX = x
    const outerCtrlY = y + h + tailLen * 0.35
    const innerCtrlX = innerX - hookSpan * 0.48
    const innerCtrlY = y + h + tailLen * 0.72
    return [
      `M ${fmt(x + r)} ${fmt(y)}`,
      `L ${fmt(x + w - r)} ${fmt(y)}`,
      `Q ${fmt(x + w)} ${fmt(y)} ${fmt(x + w)} ${fmt(y + r)}`,
      `L ${fmt(x + w)} ${fmt(y + h - r)}`,
      `Q ${fmt(x + w)} ${fmt(y + h)} ${fmt(x + w - r)} ${fmt(y + h)}`,
      `L ${fmt(innerX)} ${fmt(y + h)}`,
      `Q ${fmt(innerCtrlX)} ${fmt(innerCtrlY)} ${fmt(tx)} ${fmt(ty)}`,
      `Q ${fmt(outerCtrlX)} ${fmt(outerCtrlY)} ${fmt(x)} ${fmt(outerDropY)}`,
      `L ${fmt(x)} ${fmt(y + r)}`,
      `Q ${fmt(x)} ${fmt(y)} ${fmt(x + r)} ${fmt(y)}`,
      'Z',
    ].join(' ')
  }

  return buildRoundedRectWithTailPath(x, y, w, h, r, tx, ty, true, true)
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
  const step = Math.round(clamp(Math.min(w, h) * 0.08, 7, 12))
  const cx = x + w / 2
  const cy = y + h / 2
  const { side, isOutside } = resolveTailEdge(cx, cy, w, h, tx, ty)
  const activeTail = showTail && isOutside
  const baseHalf = step * 2
  const midHalf = step * 1.5
  const minCornerMargin = step * 4

  const parts: string[] = [
    `M ${fmt(x + step * 2)} ${fmt(y)}`,
  ]

  // Top (strictly orthogonal stepped RPG pointer)
  if (activeTail && side === 'top') {
    const anchor = Math.round(clamp(tx, x + minCornerMargin, x + w - minCornerMargin))
    const midY = Math.round(Math.min(y - step, (y + ty) / 2))
    const baseL = Math.round(Math.max(x + step * 2, anchor - baseHalf))
    const baseR = Math.round(Math.min(x + w - step * 2, anchor + baseHalf))
    const tipL = tx <= anchor ? Math.round(tx) : Math.round(Math.max(baseL, tx - step))
    const tipR = tx <= anchor ? Math.round(Math.min(baseR, tx + step)) : Math.round(tx)
    const midL = Math.round(Math.min(anchor - midHalf, tipL))
    const midR = Math.round(Math.max(anchor + midHalf, tipR))
    parts.push(`L ${fmt(baseL)} ${fmt(y)}`)
    parts.push(`L ${fmt(baseL)} ${fmt(midY)}`)
    parts.push(`L ${fmt(midL)} ${fmt(midY)}`)
    parts.push(`L ${fmt(tipL)} ${fmt(midY)}`)
    parts.push(`L ${fmt(tipL)} ${fmt(ty)}`)
    parts.push(`L ${fmt(tipR)} ${fmt(ty)}`)
    parts.push(`L ${fmt(tipR)} ${fmt(midY)}`)
    parts.push(`L ${fmt(midR)} ${fmt(midY)}`)
    parts.push(`L ${fmt(baseR)} ${fmt(midY)}`)
    parts.push(`L ${fmt(baseR)} ${fmt(y)}`)
  }
  parts.push(`L ${fmt(x + w - step * 2)} ${fmt(y)}`)
  parts.push(`L ${fmt(x + w - step * 2)} ${fmt(y + step)}`)
  parts.push(`L ${fmt(x + w - step)} ${fmt(y + step)}`)
  parts.push(`L ${fmt(x + w - step)} ${fmt(y + step * 2)}`)
  parts.push(`L ${fmt(x + w)} ${fmt(y + step * 2)}`)

  // Right (strictly orthogonal stepped RPG pointer — zero diagonals)
  if (activeTail && side === 'right') {
    const anchor = Math.round(clamp(ty, y + minCornerMargin, y + h - minCornerMargin))
    const midX = Math.round(Math.max(x + w + step, (x + w + tx) / 2))
    const baseT = Math.round(Math.max(y + step * 2, anchor - baseHalf))
    const baseB = Math.round(Math.min(y + h - step * 2, anchor + baseHalf))
    const tipT = ty <= anchor ? Math.round(ty) : Math.round(Math.max(baseT, ty - step))
    const tipB = ty <= anchor ? Math.round(Math.min(baseB, ty + step)) : Math.round(ty)
    const midT = Math.round(Math.min(anchor - midHalf, tipT))
    const midB = Math.round(Math.max(anchor + midHalf, tipB))
    parts.push(`L ${fmt(x + w)} ${fmt(baseT)}`)
    parts.push(`L ${fmt(midX)} ${fmt(baseT)}`)
    parts.push(`L ${fmt(midX)} ${fmt(midT)}`)
    parts.push(`L ${fmt(midX)} ${fmt(tipT)}`)
    parts.push(`L ${fmt(tx)} ${fmt(tipT)}`)
    parts.push(`L ${fmt(tx)} ${fmt(tipB)}`)
    parts.push(`L ${fmt(midX)} ${fmt(tipB)}`)
    parts.push(`L ${fmt(midX)} ${fmt(midB)}`)
    parts.push(`L ${fmt(midX)} ${fmt(baseB)}`)
    parts.push(`L ${fmt(x + w)} ${fmt(baseB)}`)
  }
  parts.push(`L ${fmt(x + w)} ${fmt(y + h - step * 2)}`)
  parts.push(`L ${fmt(x + w - step)} ${fmt(y + h - step * 2)}`)
  parts.push(`L ${fmt(x + w - step)} ${fmt(y + h - step)}`)
  parts.push(`L ${fmt(x + w - step * 2)} ${fmt(y + h - step)}`)
  parts.push(`L ${fmt(x + w - step * 2)} ${fmt(y + h)}`)

  // Bottom (strictly orthogonal stepped RPG pointer)
  if (activeTail && side === 'bottom') {
    const anchor = Math.round(clamp(tx, x + minCornerMargin, x + w - minCornerMargin))
    const midY = Math.round(Math.max(y + h + step, (y + h + ty) / 2))
    const baseR = Math.round(Math.min(x + w - step * 2, anchor + baseHalf))
    const baseL = Math.round(Math.max(x + step * 2, anchor - baseHalf))
    const tipR = tx >= anchor ? Math.round(tx) : Math.round(Math.min(baseR, tx + step))
    const tipL = tx >= anchor ? Math.round(Math.max(baseL, tx - step)) : Math.round(tx)
    const midR = Math.round(Math.max(anchor + midHalf, tipR))
    const midL = Math.round(Math.min(anchor - midHalf, tipL))
    parts.push(`L ${fmt(baseR)} ${fmt(y + h)}`)
    parts.push(`L ${fmt(baseR)} ${fmt(midY)}`)
    parts.push(`L ${fmt(midR)} ${fmt(midY)}`)
    parts.push(`L ${fmt(tipR)} ${fmt(midY)}`)
    parts.push(`L ${fmt(tipR)} ${fmt(ty)}`)
    parts.push(`L ${fmt(tipL)} ${fmt(ty)}`)
    parts.push(`L ${fmt(tipL)} ${fmt(midY)}`)
    parts.push(`L ${fmt(midL)} ${fmt(midY)}`)
    parts.push(`L ${fmt(baseL)} ${fmt(midY)}`)
    parts.push(`L ${fmt(baseL)} ${fmt(y + h)}`)
  }
  parts.push(`L ${fmt(x + step * 2)} ${fmt(y + h)}`)
  parts.push(`L ${fmt(x + step * 2)} ${fmt(y + h - step)}`)
  parts.push(`L ${fmt(x + step)} ${fmt(y + h - step)}`)
  parts.push(`L ${fmt(x + step)} ${fmt(y + h - step * 2)}`)
  parts.push(`L ${fmt(x)} ${fmt(y + h - step * 2)}`)

  // Left (strictly orthogonal stepped RPG pointer — zero diagonals)
  if (activeTail && side === 'left') {
    const anchor = Math.round(clamp(ty, y + minCornerMargin, y + h - minCornerMargin))
    const midX = Math.round(Math.min(x - step, (x + tx) / 2))
    const baseB = Math.round(Math.min(y + h - step * 2, anchor + baseHalf))
    const baseT = Math.round(Math.max(y + step * 2, anchor - baseHalf))
    const tipB = ty >= anchor ? Math.round(ty) : Math.round(Math.min(baseB, ty + step))
    const tipT = ty >= anchor ? Math.round(Math.max(baseT, ty - step)) : Math.round(ty)
    const midB = Math.round(Math.max(anchor + midHalf, tipB))
    const midT = Math.round(Math.min(anchor - midHalf, tipT))
    parts.push(`L ${fmt(x)} ${fmt(baseB)}`)
    parts.push(`L ${fmt(midX)} ${fmt(baseB)}`)
    parts.push(`L ${fmt(midX)} ${fmt(midB)}`)
    parts.push(`L ${fmt(midX)} ${fmt(tipB)}`)
    parts.push(`L ${fmt(tx)} ${fmt(tipB)}`)
    parts.push(`L ${fmt(tx)} ${fmt(tipT)}`)
    parts.push(`L ${fmt(midX)} ${fmt(tipT)}`)
    parts.push(`L ${fmt(midX)} ${fmt(midT)}`)
    parts.push(`L ${fmt(midX)} ${fmt(baseT)}`)
    parts.push(`L ${fmt(x)} ${fmt(baseT)}`)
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
      path = buildMangaOvalWithTailPath(x, y, w, h, tx, ty, bubble.showTail)
      textBox = {
        x: x + w * 0.14,
        y: y + h * 0.16,
        width: w * 0.72,
        height: h * 0.68,
      }
      break
    }
    case 'whisper': {
      path = buildRoundedRectWithTailPath(x, y, w, h, 20, tx, ty, bubble.showTail, false)
      strokeDasharray = '9 6'
      break
    }
    case 'chat-blue': {
      path = buildChatBubblePath(x, y, w, h, tx, ty, bubble.showTail)
      textBox = {
        x: x + w * 0.09,
        y: y + h * 0.12,
        width: w * 0.82,
        height: h * 0.76,
      }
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

export function computeCutoutStrokeWidth(
  depth: CutoutConfig['depth'],
  canvasW: number,
): number {
  const ratio = depth === 'slim' ? 0.0085 : depth === 'big' ? 0.019 : 0.014
  const minPx = depth === 'slim' ? 3 : depth === 'big' ? 5 : 4
  return Math.max(minPx, Math.round(canvasW * ratio))
}

export function computeCutoutPaths(
  config: CutoutConfig,
  canvasW: number,
  canvasH: number,
): CutoutGeometry {
  const rx = canvasW / 2
  const strokeW = computeCutoutStrokeWidth(config.depth, canvasW)
  const edgeRatio =
    config.depth === 'slim' ? 0 : config.depth === 'big' ? 0.03 : 0.015
  const sagRatio =
    config.depth === 'slim' ? 0.105 : config.depth === 'big' ? 0.145 : 0.125
  const boxyBarRatio =
    config.depth === 'slim' ? 0.09 : config.depth === 'big' ? 0.19 : 0.135
  const tailLenRatio =
    config.depth === 'slim' ? 0.11 : config.depth === 'big' ? 0.165 : 0.135

  const scaleX = canvasW / 800
  const edgeDepth = Math.round(canvasH * edgeRatio)
  const sag = Math.max(4, Math.round(canvasH * sagRatio))
  const barH = Math.round(canvasH * boxyBarRatio)
  const tailLen = Math.max(6, Math.round(canvasH * tailLenRatio))
  const tailHalfW = Math.max(4, Math.round(canvasW * 0.072))
  const edgePad = Math.max(2, Math.round(14 * scaleX))
  const minTailSpan = Math.max(4, Math.round(24 * scaleX))
  const boxyBasePad = Math.max(2, Math.round(8 * scaleX))
  const boxyMaxLeftPad = Math.max(6, Math.round(32 * scaleX))
  const minCornerR = Math.max(2, Math.round(16 * scaleX))

  const buildEdgeCutout = (isBottom: boolean): { fill: string; stroke: string } => {
    const outerY = isBottom ? canvasH : 0

    if (config.shape === 'rounded') {
      // Single continuous parabolic quadratic arch P0=(0,edgeY), P1=(rx,edgeY+2*dir*sag), P2=(W,edgeY)
      // Split exactly at tL/tR via de Casteljau so left & right curves lie on the exact same parabola.
      const edgeY = isBottom ? canvasH - edgeDepth : edgeDepth
      const dir = isBottom ? -1 : 1
      const p1y = edgeY + 2 * dir * sag
      const arcY = (t: number): number => edgeY + 4 * dir * sag * t * (1 - t)

      const isSlim = config.depth === 'slim'
      const rawCenterX =
        config.tailAlign === 'left'
          ? canvasW * 0.25
          : config.tailAlign === 'right'
            ? canvasW * 0.75
            : canvasW * 0.5
      const pLeft = clamp(
        rawCenterX - tailHalfW * (config.tailAlign === 'left' ? 0.85 : config.tailAlign === 'right' ? 1.1 : 0.95),
        edgePad,
        canvasW - tailHalfW * 2 - edgePad,
      )
      const pRight = clamp(
        rawCenterX + tailHalfW * (config.tailAlign === 'right' ? 0.85 : config.tailAlign === 'left' ? 1.1 : 0.95),
        pLeft + minTailSpan,
        canvasW - edgePad,
      )
      const tL = pLeft / canvasW
      const tR = pRight / canvasW
      const yLeft = arcY(tL)
      const yRight = arcY(tR)

      // Match viral templates: Slim = sleek inward-swept horn, Normal/Big = vertical outer shark-fin edge
      let tailTipX: number
      if (config.tailAlign === 'left') {
        tailTipX = isSlim
          ? Math.min(canvasW - edgePad, pRight + Math.round((pRight - pLeft) * 0.22))
          : pLeft
      } else if (config.tailAlign === 'right') {
        tailTipX = isSlim
          ? Math.max(edgePad, pLeft - Math.round((pRight - pLeft) * 0.22))
          : pRight
      } else {
        tailTipX = rx
      }

      const baseAnchorY = isBottom ? Math.min(yLeft, yRight) : Math.max(yLeft, yRight)
      const tipY = clamp(baseAnchorY + dir * tailLen, canvasH * 0.1, canvasH * 0.9)

      const leftCtrlX = rx * tL
      const leftCtrlY = edgeY + 2 * dir * sag * tL
      const rightCtrlX = rx * (1 + tR)
      const rightCtrlY = p1y * (1 - tR) + edgeY * tR

      const innerCurve = [
        `M 0 ${fmt(edgeY)}`,
        `Q ${fmt(leftCtrlX)} ${fmt(leftCtrlY)} ${fmt(pLeft)} ${fmt(yLeft)}`,
        `L ${fmt(tailTipX)} ${fmt(tipY)}`,
        `L ${fmt(pRight)} ${fmt(yRight)}`,
        `Q ${fmt(rightCtrlX)} ${fmt(rightCtrlY)} ${fmt(canvasW)} ${fmt(edgeY)}`,
      ].join(' ')

      const fill = `${innerCurve} L ${fmt(canvasW)} ${fmt(outerY)} L 0 ${fmt(outerY)} Z`
      return { fill, stroke: innerCurve }
    }

    // Boxy comic strip: bold inset shoulders keep the entire black stroke visible inside canvas bounds
    const sidePad = Math.max(4, Math.ceil(strokeW / 2))
    const baseEdgeY = isBottom ? canvasH - barH : barH
    const dir = isBottom ? -1 : 1
    const cornerR = Math.round(clamp(barH * 0.62, minCornerR, Math.min(canvasW * 0.1, barH)))
    const tailCenterX =
      config.tailAlign === 'left'
        ? Math.round(canvasW * 0.23)
        : config.tailAlign === 'right'
          ? Math.round(canvasW * 0.77)
          : Math.round(rx)
    const pLeft = clamp(
      tailCenterX - Math.round(tailHalfW * 0.85),
      sidePad + cornerR + boxyBasePad,
      canvasW - sidePad - cornerR - boxyMaxLeftPad,
    )
    const pRight = clamp(
      tailCenterX + Math.round(tailHalfW * 0.85),
      pLeft + minTailSpan,
      canvasW - sidePad - cornerR - boxyBasePad,
    )
    const tailTipX =
      config.tailAlign === 'left'
        ? pLeft + Math.round((pRight - pLeft) * 0.15)
        : config.tailAlign === 'right'
          ? pRight - Math.round((pRight - pLeft) * 0.15)
          : tailCenterX
    const tipY = clamp(baseEdgeY + dir * tailLen, canvasH * 0.1, canvasH * 0.9)
    const shoulderY = baseEdgeY - dir * cornerR

    const strokeCurve = [
      `M ${fmt(sidePad)} ${fmt(outerY)}`,
      `L ${fmt(sidePad)} ${fmt(shoulderY)}`,
      `Q ${fmt(sidePad)} ${fmt(baseEdgeY)} ${fmt(sidePad + cornerR)} ${fmt(baseEdgeY)}`,
      `L ${fmt(pLeft)} ${fmt(baseEdgeY)}`,
      `L ${fmt(tailTipX)} ${fmt(tipY)}`,
      `L ${fmt(pRight)} ${fmt(baseEdgeY)}`,
      `L ${fmt(canvasW - sidePad - cornerR)} ${fmt(baseEdgeY)}`,
      `Q ${fmt(canvasW - sidePad)} ${fmt(baseEdgeY)} ${fmt(canvasW - sidePad)} ${fmt(shoulderY)}`,
      `L ${fmt(canvasW - sidePad)} ${fmt(outerY)}`,
    ].join(' ')

    const fill = `${strokeCurve} Z`
    return { fill, stroke: strokeCurve }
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
