import * as fabric from 'fabric'
import { autoGroupNearbyObjects } from './bind'

export type BubbleStyle = 'rounded' | 'rectangle' | 'bruh'
export type BubbleTail = 'left' | 'center' | 'right'
export type BubbleTailSize = 'regular' | 'big'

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
): Promise<fabric.Image> {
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
      selectable: true,
      cornerStyle: 'circle',
      cornerSize: 8,
      cornerColor: '#6C63FF',
      cornerStrokeColor: '#ffffff',
      borderColor: '#6C63FF',
      transparentCorners: false,
      borderOpacityWhenMoving: 0.8,
      originX: 'center',
      originY: 'center',
      opacity: transparent ? 0.85 : 1
    })

    // If background image exists, match bubble width to it and align to requested edge
    const bg = canvas.backgroundImage
    if (bg && bg instanceof fabric.Image) {
      const bgWidth = bg.getScaledWidth()
      const bgHeight = bg.getScaledHeight()

      // Scale bubble so its displayed width equals background displayed width
      const baseW = img.width || 1
      const autoScale = bgWidth / baseW

      // Apply auto scale (takes precedence over provided scale)
      img.scale(autoScale)

      // Place bubble horizontally centered on background
      const centerX = bg.left || (canvas.width ? canvas.width / 2 : left)

      // Compute edge alignment: bubble center Y = edge + half height
      const bgTopEdgeY = (bg.top || 0) - bgHeight / 2
      const bubbleHalfH = img.getScaledHeight() / 2
      const centerY = position === 'bottom'
        ? (bgTopEdgeY + bgHeight - bubbleHalfH)
        : (bgTopEdgeY + bubbleHalfH)

      img.set({ left: centerX, top: centerY })
    } else {
      // Fallback when no background: honor provided coordinates/scale
      if (scale !== 1) img.scale(scale)
      img.set({ left, top })
    }

    // Add to canvas and set as active object
    canvas.add(img)
    canvas.setActiveObject(img)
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
): Promise<fabric.Image[]> {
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
export function removeBubble(canvas: fabric.Canvas, bubble: fabric.Image): void {
  canvas.remove(bubble)
  canvas.renderAll()
}

/**
 * Update bubble transparency
 */
export function updateBubbleTransparency(bubble: fabric.Image, transparent: boolean): void {
  bubble.set('opacity', transparent ? 0.85 : 1)
  bubble.canvas?.renderAll()
}

/**
 * Get all bubble objects from canvas
 */
export function getBubblesFromCanvas(canvas: fabric.Canvas): fabric.Image[] {
  return canvas.getObjects().filter(obj => {
    // Check if the object is a bubble (image from /bubbles/)
    if (obj.type !== 'image' || !(obj instanceof fabric.Image)) return false
    const el = obj.getElement()
    const src = (el as HTMLImageElement)?.src || ''
    return typeof src === 'string' && src.includes('/bubbles/')
  }) as fabric.Image[]
}
