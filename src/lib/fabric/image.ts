import * as fabric from 'fabric'
import { syncBubblesToBackground } from './bubble'

export interface ImageLoadOptions {
  maxWidth?: number
  maxHeight?: number
  scaleMode?: 'contain' | 'cover' | 'fill'
  opacity?: number
  selectable?: boolean
  evented?: boolean
  // Fit to canvas's visible white frame margin (in px). Default 24.
  fitMarginPx?: number
}

type SourcedImage = fabric.Image & {
  smSourcePath?: string
}

function normalizeSourcePath(imageUrl: string): string | undefined {
  const raw = imageUrl.trim()
  if (!raw) return undefined
  if (raw.startsWith('data:') || raw.startsWith('blob:')) return undefined
  if (raw.startsWith('/')) return raw

  try {
    const url = new URL(raw)
    return url.pathname || undefined
  } catch {
    return undefined
  }
}

/**
 * Load and scale image to fit canvas dimensions
 */
export async function loadImageToCanvas(
  canvas: fabric.Canvas,
  imageUrl: string,
  options: ImageLoadOptions = {}
): Promise<fabric.Image> {
  const {
    maxWidth = canvas.width! * 0.8,
    maxHeight = canvas.height! * 0.8,
    scaleMode = 'contain',
    opacity = 1,
    selectable = false,
    evented = false
  } = options

  try {
    // Use Fabric.js v6 Promise-based API
    const img = await fabric.Image.fromURL(imageUrl, {
      crossOrigin: 'anonymous'
    })

    // Get original dimensions
    const originalWidth = img.width!
    const originalHeight = img.height!

    let scaleX = 1
    let scaleY = 1

    // Calculate scale based on mode
    switch (scaleMode) {
      case 'contain':
        // Scale to fit within bounds while maintaining aspect ratio
        scaleX = maxWidth / originalWidth
        scaleY = maxHeight / originalHeight
        const containScale = Math.min(scaleX, scaleY)
        scaleX = scaleY = containScale
        break

      case 'cover':
        // Scale to cover bounds while maintaining aspect ratio
        scaleX = maxWidth / originalWidth
        scaleY = maxHeight / originalHeight
        const coverScale = Math.max(scaleX, scaleY)
        scaleX = scaleY = coverScale
        break

      case 'fill':
        // Scale to fill bounds (may distort aspect ratio)
        scaleX = maxWidth / originalWidth
        scaleY = maxHeight / originalHeight
        break
    }

    // Apply transformations
    img.set({
      scaleX,
      scaleY,
      opacity,
      selectable,
      evented,
      originX: 'center',
      originY: 'center',
    })

    // Center the image on canvas
    const canvasWidth = canvas.width!
    const canvasHeight = canvas.height!
    img.left = canvasWidth / 2
    img.top = canvasHeight / 2

    return img
  } catch (error) {
    throw new Error(`Failed to load image: ${error}`)
  }
}

/**
 * Set background image with proper scaling
 */
export async function setBackgroundImage(
  canvas: fabric.Canvas,
  imageUrl: string,
  options: ImageLoadOptions = {}
): Promise<void> {
  try {
    const img = await loadImageToCanvas(canvas, imageUrl, {
      ...options,
      selectable: false,
      evented: false,
    })
    ;(img as SourcedImage).smSourcePath = normalizeSourcePath(imageUrl)

    canvas.backgroundImage = img
    // Ensure it fits the visible white frame (with margin) immediately
    const marginPx = typeof options.fitMarginPx === 'number' ? options.fitMarginPx : 24
    fitBackgroundToCanvas(canvas, { marginPx })
    // Once background fitted, sync all bubble widths/positions to it
    syncBubblesToBackground(canvas)
    canvas.renderAll()
  } catch (error) {
    console.error('Error setting background image:', error)
    throw error
  }
}

/**
 * Fit and center existing background image to current canvas size.
 * Applies a contain-like scale with a margin factor (0-1).
 */
export function fitBackgroundToCanvas(
  canvas: fabric.Canvas,
  options: { marginPx?: number; marginRatio?: number } = {}
): void {
  const bg = canvas.backgroundImage
  if (!bg || !(bg instanceof fabric.Image)) return

  const cw = canvas.width || 0
  const ch = canvas.height || 0
  if (!cw || !ch) return

  const iw = bg.width || 1
  const ih = bg.height || 1

  // prefer fixed pixel margin to match visual white frame (e.g., m-6 → 24px)
  const marginPx = options.marginPx ?? 24
  const ratio = options.marginRatio
  let maxW: number
  let maxH: number
  if (typeof ratio === 'number') {
    maxW = cw * ratio
    maxH = ch * ratio
  } else {
    maxW = Math.max(0, cw - marginPx * 2)
    maxH = Math.max(0, ch - marginPx * 2)
  }

  const scale = Math.min(maxW / iw, maxH / ih)

  bg.set({
    originX: 'center',
    originY: 'center',
    left: cw / 2,
    top: ch / 2,
    scaleX: scale,
    scaleY: scale,
    selectable: false,
    evented: false
  })

  canvas.requestRenderAll()
}

/**
 * Add image as foreground object
 */
export async function addImageObject(
  canvas: fabric.Canvas,
  imageUrl: string,
  options: ImageLoadOptions = {}
): Promise<fabric.Image> {
  try {
    const img = await loadImageToCanvas(canvas, imageUrl, {
      ...options,
      selectable: true,
      evented: true,
    })

    canvas.add(img)
    canvas.setActiveObject(img)
    canvas.renderAll()

    return img
  } catch (error) {
    console.error('Error adding image object:', error)
    throw error
  }
}

/**
 * Create image from file
 */
export function createImageFromFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Invalid file type'))
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      if (result) {
        resolve(result)
      } else {
        reject(new Error('Failed to read file'))
      }
    }
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsDataURL(file)
  })
}

/**
 * Validate image file
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  // Check file type
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Invalid file type. Please upload JPG, PNG, or WEBP images only.'
    }
  }

  // Check file size (5MB limit)
  const maxSize = 5 * 1024 * 1024 // 5MB in bytes
  if (file.size > maxSize) {
    return {
      valid: false,
      error: 'File size too large. Please upload images smaller than 5MB.'
    }
  }

  return { valid: true }
}

/**
 * Get image dimensions from URL
 */
export async function getImageDimensions(imageUrl: string): Promise<{
  width: number
  height: number
}> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      resolve({
        width: img.naturalWidth,
        height: img.naturalHeight
      })
    }
    img.onerror = () => reject(new Error('Failed to load image'))
    img.src = imageUrl
  })
}

/**
 * Calculate optimal scale for image to fit container
 */
export function calculateOptimalScale(
  imageWidth: number,
  imageHeight: number,
  containerWidth: number,
  containerHeight: number,
  mode: 'contain' | 'cover' | 'fill' = 'contain'
): { scaleX: number; scaleY: number } {
  const scaleX = containerWidth / imageWidth
  const scaleY = containerHeight / imageHeight

  switch (mode) {
    case 'contain':
      const containScale = Math.min(scaleX, scaleY)
      return { scaleX: containScale, scaleY: containScale }

    case 'cover':
      const coverScale = Math.max(scaleX, scaleY)
      return { scaleX: coverScale, scaleY: coverScale }

    case 'fill':
      return { scaleX, scaleY }

    default:
      return { scaleX: 1, scaleY: 1 }
  }
}
