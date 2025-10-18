import * as fabric from 'fabric'

export type BubbleStyle = 'rounded' | 'rectangle' | 'bruh'
export type BubbleTail = 'left' | 'center' | 'right'

export interface BubbleOptions {
  left?: number
  top?: number
  transparent?: boolean
  scale?: number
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
    scale = 1
  } = options

  // Construct the path to the SVG file
  const path = `/bubbles/${style}-${tail}.svg`

  try {
    // Use Fabric.js v6 Promise-based API
    const img = await fabric.Image.fromURL(path, {
      // Since SVG is from public directory, no crossOrigin needed for same origin
      // But include it for future CDN compatibility
      crossOrigin: 'anonymous'
    })

    // Apply properties to the bubble
    img.set({
      left,
      top,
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
      // Use transparent SVG directly for transparency effect
      opacity: transparent ? 0.85 : 1
    })

    // Apply scale if specified
    if (scale !== 1) {
      img.scale(scale)
    }

    // Add to canvas and set as active object
    canvas.add(img)
    canvas.setActiveObject(img)
    canvas.renderAll()

    return img
  } catch (error) {
    throw new Error(`Failed to load bubble: ${path} - ${error}`)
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
