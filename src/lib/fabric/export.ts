import * as fabric from 'fabric'
import { GIFEncoder, applyPalette, quantize } from 'gifenc'
import { getBaseDimensions } from './canvas'
import { MAX_EXPORT_PX, AVOID_UPSCALE } from '@/lib/config/export'

export interface ExportOptions {
  format?: 'png'
  multiplier?: number
  maxWidth?: number
  maxHeight?: number
  quality?: number
}

export interface GIFExportOptions extends Omit<ExportOptions, 'format'> {
  maxColors?: number
}

export interface ExportResult {
  dataUrl: string
  width: number
  height: number
  size: number // in bytes
  filename: string
}

interface ExportRegion {
  left: number
  top: number
  width: number
  height: number
  finalMultiplier: number
}

function getTimestamp(): string {
  return new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-')
}

function getExportRegion(
  canvas: fabric.Canvas,
  {
    multiplier = 2,
    maxWidth = MAX_EXPORT_PX,
    maxHeight = MAX_EXPORT_PX,
  }: Pick<ExportOptions, 'multiplier' | 'maxWidth' | 'maxHeight'> = {}
): ExportRegion {
  const bg = canvas.backgroundImage
  const cw = canvas.width || 0
  const ch = canvas.height || 0

  let cropLeft = 0
  let cropTop = 0
  let cropWidth = cw
  let cropHeight = ch

  let intrinsicW = cw
  let intrinsicH = ch

  if (bg && bg instanceof fabric.Image) {
    const w = Math.max(1, bg.getScaledWidth())
    const h = Math.max(1, bg.getScaledHeight())
    const cx = bg.left || 0
    const cy = bg.top || 0

    cropWidth = Math.round(w)
    cropHeight = Math.round(h)
    cropLeft = Math.round(cx - w / 2)
    cropTop = Math.round(cy - h / 2)

    intrinsicW = Math.max(1, bg.width || w)
    intrinsicH = Math.max(1, bg.height || h)

    if (cw > 0 && ch > 0) {
      if (cropLeft < 0) cropLeft = 0
      if (cropTop < 0) cropTop = 0
      if (cropLeft + cropWidth > cw) cropWidth = cw - cropLeft
      if (cropTop + cropHeight > ch) cropHeight = ch - cropTop
      cropWidth = Math.max(1, cropWidth)
      cropHeight = Math.max(1, cropHeight)
    }
  }

  const capFromMax = Math.min(maxWidth / cropWidth, maxHeight / cropHeight)
  const capFromNoUpscale = AVOID_UPSCALE
    ? Math.min(intrinsicW / cropWidth, intrinsicH / cropHeight)
    : Number.POSITIVE_INFINITY
  const finalMultiplier = Math.max(0.1, Math.min(multiplier, capFromMax, capFromNoUpscale))

  console.log(
    `Export: crop ${cropWidth}x${cropHeight} at (${cropLeft},${cropTop}), source ${intrinsicW}x${intrinsicH}, finalMultiplier=${finalMultiplier.toFixed(2)}`
  )

  return {
    left: cropLeft,
    top: cropTop,
    width: cropWidth,
    height: cropHeight,
    finalMultiplier,
  }
}

function renderCanvasForExport(
  canvas: fabric.Canvas,
  region: ExportRegion
): HTMLCanvasElement {
  return canvas.toCanvasElement(region.finalMultiplier, {
    left: region.left,
    top: region.top,
    width: region.width,
    height: region.height,
  })
}

/**
 * Export canvas as PNG with size constraints and quality optimization
 */
export async function exportPNG(
  canvas: fabric.Canvas,
  options: ExportOptions = {}
): Promise<ExportResult> {
  const {
    multiplier = 2,
    maxWidth = MAX_EXPORT_PX,
    maxHeight = MAX_EXPORT_PX,
    quality = 0.9
  } = options
  const region = getExportRegion(canvas, { multiplier, maxWidth, maxHeight })

  try {
    const dataUrl = canvas.toDataURL({
      format: 'png',
      multiplier: region.finalMultiplier,
      quality,
      left: region.left,
      top: region.top,
      width: region.width,
      height: region.height
    })

    const finalWidth = Math.round(region.width * region.finalMultiplier)
    const finalHeight = Math.round(region.height * region.finalMultiplier)
    const base64Length = dataUrl.length - dataUrl.indexOf(',') - 1
    const size = Math.round(base64Length * 0.75)

    return {
      dataUrl,
      width: finalWidth,
      height: finalHeight,
      size,
      filename: `speechmeme-${getTimestamp()}.png`
    }
  } catch (error) {
    throw new Error(`Failed to export canvas: ${error}`)
  }
}

export async function exportGIFSingleFrame(
  canvas: fabric.Canvas,
  options: GIFExportOptions = {}
): Promise<ExportResult> {
  const {
    multiplier = 2,
    maxWidth = MAX_EXPORT_PX,
    maxHeight = MAX_EXPORT_PX,
    maxColors = 256,
  } = options

  const region = getExportRegion(canvas, { multiplier, maxWidth, maxHeight })

  try {
    const exportCanvas = renderCanvasForExport(canvas, region)
    const ctx = exportCanvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) {
      throw new Error('Failed to create export context')
    }

    const { width, height } = exportCanvas
    const imageData = ctx.getImageData(0, 0, width, height)
    const palette = quantize(imageData.data, Math.min(maxColors, 256), {
      format: 'rgba4444',
      oneBitAlpha: true,
      clearAlpha: true,
      clearAlphaThreshold: 0,
      clearAlphaColor: 0,
    })
    const index = applyPalette(imageData.data, palette, 'rgba4444')
    const transparentIndex = palette.findIndex((color) => color[3] === 0)

    const gif = GIFEncoder()
    gif.writeFrame(index, width, height, {
      palette,
      transparent: transparentIndex >= 0,
      transparentIndex,
    })
    gif.finish()

    const bytes = gif.bytesView()
    const blob = new Blob([Uint8Array.from(bytes)], { type: 'image/gif' })
    const dataUrl = URL.createObjectURL(blob)

    return {
      dataUrl,
      width,
      height,
      size: blob.size,
      filename: `speechmeme-${getTimestamp()}.gif`
    }
  } catch (error) {
    throw new Error(`Failed to export GIF: ${error}`)
  }
}

/**
 * Export canvas with specific dimensions
 */
export async function exportPNGWithDimensions(
  canvas: fabric.Canvas,
  targetWidth: number,
  targetHeight: number,
  options: Omit<ExportOptions, 'maxWidth' | 'maxHeight'> = {}
): Promise<ExportResult> {
  // Get base dimensions for consistent export quality
  const baseDimensions = getBaseDimensions(canvas)
  const { width: baseWidth, height: baseHeight } = baseDimensions

  // Calculate multipliers for both dimensions
  const scaleX = targetWidth / baseWidth
  const scaleY = targetHeight / baseHeight

  // Use the smaller multiplier to maintain aspect ratio
  const multiplier = Math.min(scaleX, scaleY)

  return exportPNG(canvas, {
    ...options,
    multiplier,
    maxWidth: targetWidth,
    maxHeight: targetHeight
  })
}

/**
 * Quick export with default settings
 */
export async function quickExport(canvas: fabric.Canvas): Promise<ExportResult> {
  return exportPNG(canvas, {
    format: 'png',
    multiplier: 2,
    maxWidth: MAX_EXPORT_PX,
    maxHeight: MAX_EXPORT_PX
  })
}

/**
 * Export with file size optimization
 */
export async function optimizedExport(
  canvas: fabric.Canvas,
  targetSizeKB: number = 500
): Promise<ExportResult> {
  let result = await exportPNG(canvas, {
    format: 'png',
    multiplier: 2,
    maxWidth: MAX_EXPORT_PX,
    maxHeight: MAX_EXPORT_PX
  })

  // If file is too large, try reducing multiplier
  while (result.size > targetSizeKB * 1024 && result.width > 512) {
    const newMultiplier = (result.width / 2) / (canvas.width || 1)
    result = await exportPNG(canvas, {
      format: 'png',
      multiplier: Math.max(newMultiplier, 0.5),
      maxWidth: MAX_EXPORT_PX,
      maxHeight: MAX_EXPORT_PX
    })
  }

  return result
}

/**
 * Download exported image
 */
export function downloadImage(result: ExportResult): void {
  try {
    const link = document.createElement('a')
    link.href = result.dataUrl
    link.download = result.filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    if (result.dataUrl.startsWith('blob:')) {
      window.setTimeout(() => URL.revokeObjectURL(result.dataUrl), 1000)
    }

    console.log(`Downloaded: ${result.filename} (${(result.size / 1024).toFixed(1)}KB)`)
  } catch (error) {
    throw new Error(`Failed to download image: ${error}`)
  }
}

/**
 * Export and download in one step
 */
export async function exportAndDownload(
  canvas: fabric.Canvas,
  options?: ExportOptions
): Promise<ExportResult> {
  const result = await exportPNG(canvas, options)
  downloadImage(result)
  return result
}

/**
 * Get export preview (lower resolution for UI preview)
 */
export async function getExportPreview(canvas: fabric.Canvas): Promise<string> {
  const bg = canvas.backgroundImage
  const cw = canvas.width || 0
  const ch = canvas.height || 0

  let left = 0
  let top = 0
  let width = cw
  let height = ch

  if (bg && bg instanceof fabric.Image) {
    const w = Math.max(1, bg.getScaledWidth())
    const h = Math.max(1, bg.getScaledHeight())
    const cx = bg.left || 0
    const cy = bg.top || 0
    left = Math.round(cx - w / 2)
    top = Math.round(cy - h / 2)
    width = Math.round(w)
    height = Math.round(h)

    // Clamp to canvas bounds
    if (cw > 0 && ch > 0) {
      if (left < 0) left = 0
      if (top < 0) top = 0
      if (left + width > cw) width = cw - left
      if (top + height > ch) height = ch - top
      width = Math.max(1, width)
      height = Math.max(1, height)
    }
  }

  return canvas.toDataURL({
    format: 'png',
    multiplier: 0.5,
    quality: 0.8,
    left,
    top,
    width,
    height
  })
}

/**
 * Validate export settings
 */
export function validateExportSettings(options: ExportOptions): {
  valid: boolean
  errors: string[]
} {
  const errors: string[] = []

  if (options.multiplier && options.multiplier < 0.1) {
    errors.push('Multiplier must be at least 0.1')
  }

  if (options.multiplier && options.multiplier > 10) {
    errors.push('Multiplier must be less than 10')
  }

  if (options.maxWidth && (options.maxWidth < 100 || options.maxWidth > 4096)) {
    errors.push('Max width must be between 100 and 4096 pixels')
  }

  if (options.maxHeight && (options.maxHeight < 100 || options.maxHeight > 4096)) {
    errors.push('Max height must be between 100 and 4096 pixels')
  }

  if (options.quality && (options.quality < 0.1 || options.quality > 1)) {
    errors.push('Quality must be between 0.1 and 1.0')
  }

  return {
    valid: errors.length === 0,
    errors
  }
}
