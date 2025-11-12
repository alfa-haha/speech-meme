import * as fabric from 'fabric'
import { fitBackgroundToCanvas } from './image'

export interface CanvasOptions {
  width?: number
  height?: number
  backgroundColor?: string
  preserveObjectStacking?: boolean
}

type ResizableCanvas = fabric.Canvas & {
  _resizeHandler?: () => void
  _resizeTimer?: ReturnType<typeof setTimeout> | null
  _resizeActive?: boolean
  _baseWidth?: number
  _baseHeight?: number
  _responsiveScale?: number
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

  // Store base dimensions for consistent export quality
  ;(canvas as ResizableCanvas)._baseWidth = width
  ;(canvas as ResizableCanvas)._baseHeight = height
  ;(canvas as ResizableCanvas)._responsiveScale = 1

  // mark active for resize lifecycle
  ;(canvas as ResizableCanvas)._resizeActive = true

  // Handle canvas resize
  function resizeCanvas() {
    const rc = canvas as ResizableCanvas
    if (!rc._resizeActive) return

    // avoid resizing a disposed/destroyed canvas
    if ((canvas as unknown as { disposed?: boolean }).disposed ||
        (canvas as unknown as { destroyed?: boolean }).destroyed) {
      return
    }

    // ensure the canvas element is still connected to DOM
    const el = canvas.getElement()
    if (!el || !(el instanceof HTMLCanvasElement) || !el.isConnected) return

    const container = canvasElement.parentElement
    if (!container) return

    // Compute usable inner content size for the child canvas.
    // Prefer clientWidth/Height (padding included, border excluded), then subtract paddings
    // so the canvas fits the true content box, not overlapping padding.
    const style = window.getComputedStyle(container)
    const padL = parseFloat(style.paddingLeft || '0')
    const padR = parseFloat(style.paddingRight || '0')
    const padT = parseFloat(style.paddingTop || '0')
    const padB = parseFloat(style.paddingBottom || '0')

    const rawClientW = container.clientWidth
    const rawClientH = container.clientHeight

    let containerWidth = Math.max(0, rawClientW - padL - padR)
    let containerHeight = Math.max(0, rawClientH - padT - padB)

    // Fallbacks in case measurements are unavailable
    if (!Number.isFinite(containerWidth) || containerWidth <= 0) {
      const rect = container.getBoundingClientRect()
      containerWidth = Math.max(0, rect.width - padL - padR)
    }
    if (!Number.isFinite(containerHeight) || containerHeight <= 0) {
      const rect = container.getBoundingClientRect()
      containerHeight = Math.max(0, rect.height - padT - padB)
    }

    // Calculate scale to fit the parent container. The canvas element is now
    // wrapped by the white-frame container which already has the desired margin.
    const availableWidth = Math.max(0, containerWidth)
    const availableHeight = Math.max(0, containerHeight)

    const scaleX = availableWidth / width
    const scaleY = availableHeight / height
    const rawScale = Math.min(scaleX, scaleY)
    const scale = Number.isFinite(rawScale) && rawScale > 0 ? Math.min(rawScale, 1) : 1

    // Store responsive scale for export calculations
    ;(canvas as ResizableCanvas)._responsiveScale = scale

    // Apply scale to canvas dimensions only (no setZoom to avoid double scaling)
    try {
      const newW = Math.round(width * scale)
      const newH = Math.round(height * scale)
      canvas.setDimensions({ width: newW, height: newH })
    } catch {
      return
    }

    // Keep background image fitted and centered to new canvas size (canvas already equals white frame)
    fitBackgroundToCanvas(canvas, { marginPx: 0 })

    canvas.requestRenderAll()
  }

  // Initial resize
  ;(canvas as ResizableCanvas)._resizeTimer = setTimeout(resizeCanvas, 120)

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
  const rc = canvas as ResizableCanvas
  // mark inactive to stop future resizes
  rc._resizeActive = false

  const resizeHandler = rc._resizeHandler
  if (resizeHandler) {
    window.removeEventListener('resize', resizeHandler)
  }
  if (rc._resizeTimer) {
    clearTimeout(rc._resizeTimer)
    rc._resizeTimer = null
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
 * Get base dimensions for consistent export quality
 */
export function getBaseDimensions(canvas: fabric.Canvas): { width: number; height: number } {
  const rc = canvas as ResizableCanvas

  // Prefer stored base dimensions for consistent export quality
  if (rc._baseWidth && rc._baseHeight) {
    return {
      width: rc._baseWidth,
      height: rc._baseHeight
    }
  }

  // Fallback to current canvas dimensions (for backward compatibility)
  return {
    width: canvas.width || 800,
    height: canvas.height || 600
  }
}

/**
 * Get responsive scale factor
 */
export function getResponsiveScale(canvas: fabric.Canvas): number {
  const rc = canvas as ResizableCanvas
  return rc._responsiveScale || 1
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
  const { opacity = 1, scaleX, scaleY } = options

  try {
    // Use Fabric.js v6 Promise-based API
    const img = await fabric.Image.fromURL(imageUrl, {
      crossOrigin: 'anonymous'
    })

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
  } catch (error) {
    throw new Error(`Failed to load background image: ${error}`)
  }
}
