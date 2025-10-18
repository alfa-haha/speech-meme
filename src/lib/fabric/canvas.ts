import * as fabric from 'fabric'

export interface CanvasOptions {
  width?: number
  height?: number
  backgroundColor?: string
  preserveObjectStacking?: boolean
}

type ResizableCanvas = fabric.Canvas & {
  _resizeHandler?: () => void
}

/**
 * Initialize Fabric.js canvas with proper settings for meme editing
 */
export function initCanvas(canvasElement: HTMLCanvasElement, options: CanvasOptions = {}) {
  const {
    width = 800,
    height = 600,
    backgroundColor = 'transparent',
    preserveObjectStacking = true
  } = options

  // Get device pixel ratio for crisp rendering
  const dpr = window.devicePixelRatio || 1

  // Create fabric canvas
  const canvas = new fabric.Canvas(canvasElement, {
    width,
    height,
    backgroundColor,
    preserveObjectStacking,
    selection: true,

    // Enable object controls
    hasControls: true,
    hasBorders: true,

    // Disable default rendering optimizations for better quality
    renderOnAddRemove: true,

    // Set canvas dimensions accounting for device pixel ratio
    enableRetinaScaling: true,

    // Viewport settings
    viewportTransform: [1, 0, 0, 1, 0, 0],
  })

  // Set default object properties
  canvas.on('object:added', (e) => {
    if (e.target) {
      // Ensure objects are properly scaled for high DPI displays
      e.target.set({
        cornerSize: 8,
        cornerColor: '#6C63FF',
        cornerStrokeColor: '#ffffff',
        borderColor: '#6C63FF',
        transparentCorners: false,
        borderOpacityWhenMoving: 0.8,
      })
    }
  })

  // Handle canvas resize
  function resizeCanvas() {
    const container = canvasElement.parentElement
    if (!container) return

    // Use getBoundingClientRect for more reliable measurements
    const rect = container.getBoundingClientRect()
    const containerWidth = rect.width
    let containerHeight = rect.height

    // Fallback to base height if container height is 0 or invalid
    if (!Number.isFinite(containerHeight) || containerHeight <= 0) {
      containerHeight = height
    }

    // Calculate scale to fit container while maintaining aspect ratio
    const scaleX = containerWidth / width
    const scaleY = containerHeight / height
    const rawScale = Math.min(scaleX, scaleY)
    const scale = Number.isFinite(rawScale) && rawScale > 0 ? Math.min(rawScale, 1) : 1

    // Apply scale to canvas dimensions only (no setZoom to avoid double scaling)
    canvas.setDimensions({
      width: Math.round(width * scale),
      height: Math.round(height * scale)
    })

    canvas.requestRenderAll()
  }

  // Initial resize
  setTimeout(resizeCanvas, 100)

  // Add resize listener
  window.addEventListener('resize', resizeCanvas)

  // Store resize function for cleanup
  ;(canvas as ResizableCanvas)._resizeHandler = resizeCanvas

  return canvas
}

/**
 * Clean up canvas event listeners
 */
export function disposeCanvas(canvas: fabric.Canvas) {
  const resizeHandler = (canvas as ResizableCanvas)._resizeHandler
  if (resizeHandler) {
    window.removeEventListener('resize', resizeHandler)
  }

  canvas.dispose()
}

/**
 * Get canvas data URL with options
 */
export function getCanvasDataURL(
  canvas: fabric.Canvas,
  options: {
    format?: 'png' | 'jpeg' | 'webp'
    quality?: number
    multiplier?: number
    maxWidth?: number
    maxHeight?: number
  } = {}
): string {
  const {
    format = 'png',
    quality = 0.9,
    multiplier = 2, // For high resolution export
    maxWidth = 2048,
    maxHeight = 2048
  } = options

  // Calculate scale if max dimensions are specified
  const { width, height } = canvas
  let scale = 1

  if (width > maxWidth || height > maxHeight) {
    const scaleX = maxWidth / width
    const scaleY = maxHeight / height
    scale = Math.min(scaleX, scaleY)
  }

  const finalMultiplier = multiplier * scale

  return canvas.toDataURL({
    format,
    quality,
    multiplier: finalMultiplier,
    left: 0,
    top: 0,
    width,
    height,
  })
}

/**
 * Clear all objects from canvas
 */
export function clearCanvas(canvas: fabric.Canvas) {
  canvas.clear()
  canvas.backgroundColor = 'transparent'
  canvas.renderAll()
}

/**
 * Set canvas background image
 */
export async function setCanvasBackgroundImage(
  canvas: fabric.Canvas,
  imageUrl: string,
  options: {
    opacity?: number
    scaleX?: number
    scaleY?: number
  } = {}
) {
  return new Promise<void>((resolve, reject) => {
    fabric.Image.fromURL(imageUrl, { crossOrigin: 'anonymous' }, (img: fabric.Image) => {
      if (!img) {
        reject(new Error('Failed to load image'))
        return
      }

      const { opacity = 1, scaleX, scaleY } = options

      // Apply scaling if provided
      if (scaleX !== undefined) img.scaleX = scaleX
      if (scaleY !== undefined) img.scaleY = scaleY

      img.set({
        opacity,
        selectable: false, // Background should not be selectable
        evented: false,
      })

      canvas.backgroundImage = img
      canvas.renderAll()

      resolve()
    })
  })
}
