import * as fabric from 'fabric'
import { autoGroupNearbyObjects, isBubbleTextGroup, ungroupObjects } from './bind'

// Maximum fraction of background image height that a bubble
// is allowed to occupy. If the width-based scale results in
// a taller bubble, we uniformly shrink it to this cap.
const MAX_BUBBLE_HEIGHT_RATIO = 0.25

export type BubbleStyle = 'rounded' | 'rectangle' | 'bruh'
export type BubbleTail = 'left' | 'center' | 'right'
export type BubbleTailSize = 'regular' | 'big'

// Extended interface for custom bubble properties
interface BubbleImage extends fabric.Image {
  smKind?: 'bubble'
  smPosition?: 'top' | 'bottom'
}

export interface BubbleOptions {
  left?: number
  top?: number
  transparent?: boolean
  scale?: number
  // Tail size dimension (used by certain styles like rounded)
  tailSize?: BubbleTailSize
  // Preferred vertical position relative to the background image
  position?: 'top' | 'bottom'
}

/**
 * Add speech bubble to canvas
 */
export async function addBubble(
  canvas: fabric.Canvas,
  style: BubbleStyle,
  tail: BubbleTail,
  options: BubbleOptions = {}
): Promise<BubbleImage> {
  const {
    left = 100,
    top = 100,
    transparent = false,
    scale = 1,
    tailSize = 'regular',
    position = 'top'
  } = options

  if (getBubblesFromCanvas(canvas).length >= 2) {
    throw new Error('You can only add up to 2 bubbles.')
  }

  // Resolve asset path with graceful fallback between SVG and PNG variants.
  // PNGs are used for WYSIWYG previews and can also be used on canvas.
  function resolveAssetCandidates(): string[] {
    // SVG candidate names (historic naming)
    const svgName = style === 'rounded' && tailSize === 'big'
      ? `${style}-big-${tail}.svg`
      : `${style}-${tail}.svg`

    // PNG candidate names (actual files in /public/bubbles)
    // rounded regular -> tail_*.png
    // rounded big     -> big_tail_*.png
    // rectangle       -> rectangle_tail_*.png / rectangle_big_tail_*.png
    // bruh            -> bruh_tail_*.png (no big variants)
    let pngName = ''
    if (style === 'rounded') {
      pngName = tailSize === 'big' ? `big_tail_${tail}.png` : `tail_${tail}.png`
    } else if (style === 'rectangle') {
      pngName = tailSize === 'big'
        ? `rectangle_big_tail_${tail}.png`
        : `rectangle_tail_${tail}.png`
    } else {
      // bruh
      pngName = `bruh_tail_${tail}.png`
    }

    return [`/bubbles/${svgName}`, `/bubbles/${pngName}`]
  }

  try {
    // Try loading SVG first, fallback to PNG if missing
    const candidates = resolveAssetCandidates()
    let img: fabric.Image | null = null
    let lastErr: unknown = null
    for (const url of candidates) {
      try {
        // Use Fabric.js v6 Promise-based API
        img = await fabric.Image.fromURL(url, { crossOrigin: 'anonymous' })
        break
      } catch (e) {
        lastErr = e
        continue
      }
    }
    if (!img) {
      throw new Error(`Failed to load bubble asset for ${style}/${tail}/${tailSize}: ${String(lastErr)}`)
    }

    // Default properties (center-origin for easier math)
    img.set({
      selectable: false,
      evented: false,
      // Fully lock transform & movement (user cannot adjust size or position)
      hasControls: false,
      hasBorders: false,
      lockScalingFlip: true,
      lockRotation: true,
      lockScalingX: true,
      lockScalingY: true,
      lockSkewingX: true,
      lockSkewingY: true,
      lockMovementX: true,
      lockMovementY: true,
      originX: 'center',
      originY: 'center',
      opacity: transparent ? 0.85 : 1
    })

    // mark custom meta for later synchronization during resize
    const bubbleImg = img as BubbleImage
    bubbleImg.smKind = 'bubble'
    bubbleImg.smPosition = position
    // Apply vertical mirror for bottom bubbles so shape visually flips
    img.set('flipY', position === 'bottom')

    // If background image exists, match bubble width to it and align to requested edge
    const bg = canvas.backgroundImage
    if (bg && bg instanceof fabric.Image) {
      const bgWidth = bg.getScaledWidth()
      const bgHeight = bg.getScaledHeight()

      // Scale bubble so its displayed width equals background displayed width
      const baseW = img.width || 1
      const baseH = img.height || 1
      // Slightly reduce to avoid 1px overflow due to rounding
      const scaleX = (bgWidth - 1) / baseW

      // Height cap: keep width fixed (scaleX), and if the resulting height
      // would exceed 18% of background height, only compress height (scaleY)
      // to meet the cap; otherwise keep original aspect ratio (scaleY=scaleX).
      const maxHeight = bgHeight * MAX_BUBBLE_HEIGHT_RATIO
      const expectedHeight = baseH * scaleX
      const scaleY = expectedHeight > maxHeight ? (maxHeight / baseH) : scaleX

      // Apply non-uniform scale (keep width, cap height if needed)
      img.set({ scaleX, scaleY })

      // Place bubble horizontally centered on background
      const centerX = bg.left || (canvas.width ? canvas.width / 2 : left)

      // Compute edge alignment based on actual image edges (not white canvas)
      // Align bubble's top/bottom edge to image's top/bottom edge respectively
      const bgTopEdgeY = (bg.top || 0) - bgHeight / 2
      const bgBottomEdgeY = bgTopEdgeY + bgHeight
      const bubbleHalfH = img.getScaledHeight() / 2
      const centerY = position === 'bottom'
        ? (bgBottomEdgeY - bubbleHalfH)
        : (bgTopEdgeY + bubbleHalfH)

      img.set({ left: centerX, top: centerY })
    } else {
      // Fallback when no background: honor provided coordinates/scale
      if (scale !== 1) img.scale(scale)
      img.set({ left, top })
    }

    // Add to canvas and set as active object
    canvas.add(img)
    // Do not set active (locked)
    canvas.discardActiveObject()

    // Ensure bubbles always render beneath any caption/text objects
    try {
      const objs = canvas.getObjects()
      const textIndexes: number[] = []
      for (let i = 0; i < objs.length; i++) {
        const o = objs[i]
        if (o.type === 'textbox' && o instanceof fabric.Textbox) {
          textIndexes.push(i)
        }
      }
      if (textIndexes.length > 0) {
        const minIdx = Math.min(...textIndexes)
        // Move bubble just below the first textbox (clamp to 0)
        const targetIndex = Math.max(0, minIdx - 1)
        // Fabric v6: move through canvas API
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ;(canvas as any).moveObjectTo?.(img, targetIndex)
      }
    } catch { /* ignore */ }

    canvas.renderAll()
    autoGroupNearbyObjects(canvas)

    return img
  } catch (error) {
    throw new Error(`Failed to load bubble: ${style}/${tail}/${tailSize} - ${error}`)
  }
}

/**
 * Add multiple bubbles in a row (for quick testing)
 */
export function addBubblesRow(
  canvas: fabric.Canvas,
  bubbles: Array<{ style: BubbleStyle; tail: BubbleTail; options?: BubbleOptions }>
): Promise<BubbleImage[]> {
  const promises = bubbles.map(({ style, tail, options = {} }, index) => {
    return addBubble(canvas, style, tail, {
      ...options,
      left: 150 + (index * 120), // Space them horizontally
      top: 150
    })
  })

  return Promise.all(promises)
}

/**
 * Remove bubble from canvas
 */
export function removeBubble(canvas: fabric.Canvas, bubble: BubbleImage): void {
  canvas.remove(bubble)
  canvas.renderAll()
}

/**
 * Update bubble transparency
 */
export function updateBubbleTransparency(bubble: BubbleImage, transparent: boolean): void {
  bubble.set('opacity', transparent ? 0.85 : 1)
  bubble.canvas?.renderAll()
}

/**
 * Get all bubble objects from canvas
 */
export function getBubblesFromCanvas(canvas: fabric.Canvas): BubbleImage[] {
  const result: BubbleImage[] = []

  function collectFrom(obj: fabric.Object): void {
    if (obj.type === 'image' && obj instanceof fabric.Image) {
      const el = obj.getElement()
      const src = (el as HTMLImageElement)?.src || ''
      const bubbleObj = obj as BubbleImage
      if (bubbleObj.smKind === 'bubble' || (typeof src === 'string' && src.includes('/bubbles/'))) {
        result.push(obj as BubbleImage)
      }
      return
    }
    if (obj.type === 'group' && obj instanceof fabric.Group) {
      obj.getObjects().forEach(child => collectFrom(child))
      return
    }
  }

  canvas.getObjects().forEach(obj => collectFrom(obj))
  return result
}

/**
 * Remove all bubbles. If a bubble is inside a bubble-text group, optionally remove the
 * text as well or preserve it by ungrouping first and removing only the bubble image.
 */
export function removeAllBubbles(
  canvas: fabric.Canvas,
  options: { removeGroupedTexts?: boolean } = {}
): void {
  const { removeGroupedTexts = false } = options

  // First handle groups that contain bubbles
  canvas.getObjects().forEach(obj => {
    if (obj.type === 'group' && obj instanceof fabric.Group) {
      if (isBubbleTextGroup(obj)) {
        if (removeGroupedTexts) {
          canvas.remove(obj)
        } else {
          // Ungroup and remove only the bubble image
          const { bubble, text } = ungroupObjects(canvas, obj)
          if (bubble) canvas.remove(bubble)
          if (text) canvas.add(text)
        }
      }
    }
  })

  // Then remove any top-level bubble images
  canvas.getObjects().forEach(obj => {
    if (obj.type === 'image' && obj instanceof fabric.Image) {
      const el = obj.getElement()
      const src = (el as HTMLImageElement)?.src || ''
      const bubbleObj = obj as BubbleImage
      if (bubbleObj.smKind === 'bubble' || (typeof src === 'string' && src.includes('/bubbles/'))) {
        canvas.remove(obj)
      }
    }
  })

  canvas.requestRenderAll()
}

/**
 * Sync all bubble widths to match background image width and align to edge.
 * Keeps horizontal center locked to background center; aligns to stored position (top/bottom).
 */
export function syncBubblesToBackground(canvas: fabric.Canvas) {
  const bg = canvas.backgroundImage
  if (!bg || !(bg instanceof fabric.Image)) return

  const bgWidth = bg.getScaledWidth()
  const bgHeight = bg.getScaledHeight()
  const centerX = bg.left || (canvas.width ? canvas.width / 2 : 0)
  const bgTopEdgeY = (bg.top || 0) - bgHeight / 2
  const bgBottomEdgeY = bgTopEdgeY + bgHeight

  getBubblesFromCanvas(canvas).forEach((img) => {
    const baseW = img.width || 1
    const baseH = img.height || 1
    const scaleX = (bgWidth - 1) / baseW

    // Enforce the same 18% max-height rule on resync.
    const maxHeight = bgHeight * MAX_BUBBLE_HEIGHT_RATIO
    const expectedHeight = baseH * scaleX
    const scaleY = expectedHeight > maxHeight ? (maxHeight / baseH) : scaleX

    img.set({ scaleX, scaleY })

    const bubbleHalfH = img.getScaledHeight() / 2
    const pos: 'top' | 'bottom' = (img as BubbleImage).smPosition === 'bottom' ? 'bottom' : 'top'
    // Ensure flipped state stays in sync with position
    img.set('flipY', pos === 'bottom')
    // Align bubble edge to actual image edge
    const centerY = pos === 'bottom' ? (bgBottomEdgeY - bubbleHalfH) : (bgTopEdgeY + bubbleHalfH)
    img.set({ left: centerX, top: centerY })
  })

  canvas.requestRenderAll()
}
