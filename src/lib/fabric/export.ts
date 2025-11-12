import * as fabric from 'fabric'
import { getBaseDimensions } from './canvas'
import { MAX_EXPORT_PX, AVOID_UPSCALE } from '@/lib/config/export'

export interface ExportOptions {
  format?: 'png'
  multiplier?: number
  maxWidth?: number
  maxHeight?: number
  quality?: number
}

export interface ExportResult {
  dataUrl: string
  width: number
  height: number
  size: number // in bytes
  filename: string
}

/**
 * Export canvas as PNG with size constraints and quality optimization
 */
export async function exportPNG(
  canvas: fabric.Canvas,
  options: ExportOptions = {}
): Promise<ExportResult> {
  const {
    format = 'png',
    multiplier = 2,
    maxWidth = MAX_EXPORT_PX,
    maxHeight = MAX_EXPORT_PX,
    quality = 0.9
  } = options

  // Get base dimensions for consistent export quality
  const baseDimensions = getBaseDimensions(canvas)
  const { width: baseWidth, height: baseHeight } = baseDimensions

  // Calculate the maximum allowed scale so that the final output does NOT exceed the caps.
  // Also optionally avoid upscaling beyond 1x for memory reasons.
  const capScale = Math.min(maxWidth / baseWidth, maxHeight / baseHeight)
  const noUpscaleCap = AVOID_UPSCALE ? 1 : Number.POSITIVE_INFINITY
  const finalMultiplier = Math.min(multiplier, capScale, noUpscaleCap)

  console.log(`Export: base canvas ${baseWidth}x${baseHeight}, capScale=${capScale.toFixed(2)}, finalMultiplier=${finalMultiplier.toFixed(2)}`)

  try {
    // Export with optimized settings using base dimensions
    const dataUrl = canvas.toDataURL({
      format,
      multiplier: finalMultiplier,
      quality,
      left: 0,
      top: 0,
      width: baseWidth,
      height: baseHeight
    })

    // Calculate final dimensions
    const finalWidth = Math.round(baseWidth * finalMultiplier)
    const finalHeight = Math.round(baseHeight * finalMultiplier)

    // Estimate file size (base64 string length * 0.75)
    const base64Length = dataUrl.length - dataUrl.indexOf(',') - 1
    const size = Math.round(base64Length * 0.75)

    // Generate filename
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-')
    const filename = `speechmeme-${timestamp}.png`

    return {
      dataUrl,
      width: finalWidth,
      height: finalHeight,
      size,
      filename
    }
  } catch (error) {
    throw new Error(`Failed to export canvas: ${error}`)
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
    // Create download link
    const link = document.createElement('a')
    link.href = result.dataUrl
    link.download = result.filename

    // Trigger download
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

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
  return canvas.toDataURL({
    format: 'png',
    multiplier: 0.5,
    quality: 0.8,
    width: canvas.width,
    height: canvas.height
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
