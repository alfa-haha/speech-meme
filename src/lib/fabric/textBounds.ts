import * as fabric from 'fabric'

export interface RectBounds {
  left: number
  top: number
  right: number
  bottom: number
  width: number
  height: number
}

/**
 * Get the current background image bounds in canvas coordinates.
 * Returns null if there is no background image.
 */
export function getBackgroundBounds(canvas: fabric.Canvas): RectBounds | null {
  const bg = canvas.backgroundImage
  if (!bg || !(bg instanceof fabric.Image)) return null

  const w = Math.max(1, bg.getScaledWidth())
  const h = Math.max(1, bg.getScaledHeight())
  const cx = bg.left || 0
  const cy = bg.top || 0
  const left = cx - w / 2
  const top = cy - h / 2
  return {
    left,
    top,
    right: left + w,
    bottom: top + h,
    width: w,
    height: h
  }
}

/**
 * Center horizontally and place textbox near the lower portion of the image.
 * By default positions the textbox around the 82% height line (i.e., bottom 18%).
 * Keeps the textbox fully within image bounds.
 */
export function placeTextboxBottomQuarter(
  canvas: fabric.Canvas,
  textbox: fabric.Textbox,
  margin = 12,
  verticalRatio = 0.82
): void {
  const bounds = getBackgroundBounds(canvas)
  if (!bounds) return

  // Ensure it does not exceed image width; do not force-expanding narrower widths
  const maxAllowed = Math.max(10, Math.floor(bounds.width - margin * 2))
  const currentW = textbox.width || 0
  if (currentW > maxAllowed) {
    textbox.set('width', maxAllowed)
  }

  // Compute desired center point at the given vertical ratio of image height
  const centerX = bounds.left + bounds.width / 2
  const centerY = bounds.top + bounds.height * verticalRatio

  // Measure textbox scaled dimensions
  const w = textbox.getScaledWidth()
  const h = textbox.getScaledHeight()

  // Top-left for originX/Y = left/top
  let left = Math.round(centerX - w / 2)
  let top = Math.round(centerY - h / 2)

  // Clamp fully inside bounds
  left = Math.min(Math.max(bounds.left + margin, left), bounds.right - w - margin)
  top = Math.min(Math.max(bounds.top + margin, top), bounds.bottom - h - margin)

  textbox.set({ left, top })
  textbox.setCoords()
  textbox.canvas?.requestRenderAll()
}

/**
 * Keep a textbox constrained within the background image bounds.
 */
export function clampTextboxToBackground(canvas: fabric.Canvas, textbox: fabric.Textbox, margin = 2): void {
  const bounds = getBackgroundBounds(canvas)
  if (!bounds) return
  const w = textbox.getScaledWidth()
  const h = textbox.getScaledHeight()
  let left = textbox.left || 0
  let top = textbox.top || 0

  left = Math.min(Math.max(bounds.left + margin, left), bounds.right - w - margin)
  top = Math.min(Math.max(bounds.top + margin, top), bounds.bottom - h - margin)

  textbox.set({ left, top })
  textbox.setCoords()
}

/**
 * Ensure the textbox width never exceeds background width minus margins
 */
export function ensureTextboxWidth(canvas: fabric.Canvas, textbox: fabric.Textbox, margin = 12): void {
  const bounds = getBackgroundBounds(canvas)
  if (!bounds) return
  const maxW = Math.max(20, Math.floor(bounds.width - margin * 2))
  const currentW = textbox.width || 0
  // Only shrink overly wide boxes; do not expand smaller widths
  if (currentW > maxW) {
    textbox.set('width', maxW)
    textbox.setCoords()
  }
}

/**
 * Reduce font size if the textbox exceeds background bounds height; returns true if adjusted.
 */
export function shrinkToFitBackground(canvas: fabric.Canvas, textbox: fabric.Textbox, minFontSize = 12): boolean {
  const bounds = getBackgroundBounds(canvas)
  if (!bounds) return false

  let adjusted = false
  let fontSize = textbox.fontSize || 24
  const attempts = 30
  for (let i = 0; i < attempts; i++) {
    const w = textbox.getScaledWidth()
    const h = textbox.getScaledHeight()
    const left = textbox.left || 0
    const top = textbox.top || 0
    if (w <= bounds.width && h <= bounds.height && left >= bounds.left && top >= bounds.top && (left + w) <= bounds.right && (top + h) <= bounds.bottom) {
      break
    }
    const next = Math.max(minFontSize, Math.floor(fontSize * 0.96))
    if (next === fontSize) break
    fontSize = next
    textbox.set('fontSize', fontSize)
    adjusted = true
  }
  if (adjusted) {
    textbox.setCoords()
  }
  return adjusted
}

/**
 * Attach movement and scaling constraints to a textbox to keep it inside the background image.
 */
export function attachTextboxConstraints(canvas: fabric.Canvas, textbox: fabric.Textbox): void {
  const fitsBackground = (): boolean => {
    const bounds = getBackgroundBounds(canvas)
    if (!bounds) return true
    const w = textbox.getScaledWidth()
    const h = textbox.getScaledHeight()
    const left = textbox.left || 0
    const top = textbox.top || 0
    return (
      w <= bounds.width &&
      h <= bounds.height &&
      left >= bounds.left &&
      top >= bounds.top &&
      left + w <= bounds.right &&
      top + h <= bounds.bottom
    )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const setLastGood = () => { (textbox as any)._smLastGoodText = textbox.text }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const getLastGood = (): string | undefined => (textbox as any)._smLastGoodText

  const onMoving = () => {
    ensureTextboxWidth(canvas, textbox)
    clampTextboxToBackground(canvas, textbox)
    if (fitsBackground()) setLastGood()
  }
  const onScaling = () => {
    // If scaling would push it outside, clamp position then shrink font size a bit
    clampTextboxToBackground(canvas, textbox)
    shrinkToFitBackground(canvas, textbox)
    if (fitsBackground()) setLastGood()
  }
  const onChanged = () => {
    ensureTextboxWidth(canvas, textbox)
    // Keep centered horizontally when width updates? We'll just clamp afterward.
    clampTextboxToBackground(canvas, textbox)
    const adjusted = shrinkToFitBackground(canvas, textbox)
    if (!fitsBackground()) {
      // Try to revert when cannot fit even at minimum size
      const prev = getLastGood()
      if (prev && textbox.text !== prev) {
        textbox.set('text', prev)
        textbox.setCoords()
      }
    } else if (adjusted || fitsBackground()) {
      setLastGood()
    }
  }

  const onModified = () => {
    ensureTextboxWidth(canvas, textbox)
    clampTextboxToBackground(canvas, textbox)
    shrinkToFitBackground(canvas, textbox)
    setLastGood()
  }

  textbox.on('moving', onMoving)
  textbox.on('scaling', onScaling)
  textbox.on('changed', onChanged)
  textbox.on('modified', onModified)
}
