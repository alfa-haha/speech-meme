import { detectPlatformFeatures } from '@/lib/compat/featureDetection'

export interface CopyOptions {
  fallbackToDownload?: boolean
  showErrorMessage?: boolean
}

function hasWindowContext(): boolean {
  return typeof window !== 'undefined'
}

function hasNavigatorContext(): boolean {
  return typeof navigator !== 'undefined'
}

/**
 * Check if clipboard copying is supported on current platform
 */
export function isCopySupported(): boolean {
  const snapshot = detectPlatformFeatures()
  return snapshot.canClipboardPNG && !snapshot.isMobile
}

/**
 * Get platform-specific copy limitations
 */
export function getCopyLimitations(): {
  supported: boolean
  reason?: string
  suggestion?: string
} {
  const snapshot = detectPlatformFeatures()

  if (!hasWindowContext() || !hasNavigatorContext()) {
    return {
      supported: false,
      reason: 'Clipboard API not available in this environment',
      suggestion: 'Use the Download button instead'
    }
  }

  if (snapshot.isMobile) {
    return {
      supported: false,
      reason: 'Mobile browsers don\'t support copying images to clipboard',
      suggestion: 'Use the Download button instead'
    }
  }

  if (!('ClipboardItem' in window)) {
    return {
      supported: false,
      reason: 'Browser doesn\'t support Clipboard API',
      suggestion: 'Use the Download button instead'
    }
  }

  if (!navigator.clipboard) {
    return {
      supported: false,
      reason: 'Clipboard API not available',
      suggestion: 'Use the Download button instead'
    }
  }

  if (snapshot.isSafari) {
    return {
      supported: false,
      reason: 'Safari has limited clipboard support for images',
      suggestion: 'Use the Download button instead'
    }
  }

  if (snapshot.isWeChat) {
    return {
      supported: false,
      reason: 'WeChat browser blocks clipboard access',
      suggestion: 'Use the Download button instead'
    }
  }

  if (!snapshot.canClipboardPNG) {
    return {
      supported: false,
      reason: 'Clipboard image support is unavailable',
      suggestion: 'Use the Download button instead'
    }
  }

  return { supported: true }
}

/**
 * Copy PNG image data URL to clipboard
 */
export async function copyPNG(
  dataUrl: string,
  options: CopyOptions = {}
): Promise<void> {
  const { /* fallbackToDownload = true, */ showErrorMessage = true } = options
  const snapshot = detectPlatformFeatures()

  // Check support first
  const limitations = getCopyLimitations()
  if (!limitations.supported) {
    const error = new Error(limitations.reason || 'Copy not supported')

    if (showErrorMessage && limitations.suggestion) {
      console.warn(`${error.message}. ${limitations.suggestion}`)
    }

    throw error
  }

  try {
    // Convert data URL to blob
    const blob = await dataUrlToBlob(dataUrl)

    // Create ClipboardItem
    const clipboardItem = new ClipboardItem({
      'image/png': blob
    })

    // Write to clipboard
    await navigator.clipboard.write([clipboardItem])

    console.log('Image copied to clipboard successfully')
  } catch (error) {
    const errorMessage = `Failed to copy image: ${error}`

    // Provide platform-specific error details
    if (snapshot.isSafari) {
      console.warn(`${errorMessage}. Safari may have restrictions - try using Download.`)
    } else if (snapshot.isWeChat) {
      console.warn(`${errorMessage}. WeChat browser blocks clipboard access - use Download.`)
    } else {
      console.error(errorMessage)
    }

    throw new Error(errorMessage)
  }
}

/**
 * Copy canvas directly to clipboard
 */
export async function copyCanvasToClipboard(
  canvas: HTMLCanvasElement,
  options: CopyOptions = {}
): Promise<void> {
  try {
    // Get PNG data URL from canvas
    const dataUrl = canvas.toDataURL('image/png', 0.9)

    // Copy to clipboard
    await copyPNG(dataUrl, options)
  } catch (error) {
    throw new Error(`Failed to copy canvas: ${error}`)
  }
}

/**
 * Convert data URL to blob
 */
export async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  try {
    const response = await fetch(dataUrl)
    return await response.blob()
  } catch (error) {
    throw new Error(`Failed to convert data URL to blob: ${error}`)
  }
}

/**
 * Alternative copy method using legacy techniques (fallback)
 */
export async function legacyCopyImage(dataUrl: string): Promise<boolean> {
  try {
    // Create a temporary image element
    const img = new Image()
    img.src = dataUrl

    await new Promise((resolve, reject) => {
      img.onload = resolve
      img.onerror = reject
    })

    // Create a temporary canvas
    const tempCanvas = document.createElement('canvas')
    tempCanvas.width = img.width
    tempCanvas.height = img.height
    const ctx = tempCanvas.getContext('2d')

    if (!ctx) {
      throw new Error('Failed to get canvas context')
    }

    // Draw image to canvas
    ctx.drawImage(img, 0, 0)

    // Try to copy using selection API (very limited support)
    try {
      const selection = document.getSelection()
      if (selection) {
        const range = document.createRange()
        range.selectNodeContents(tempCanvas)
        selection.removeAllRanges()
        selection.addRange(range)

        // Try execCommand copy
        const success = document.execCommand('copy')
        selection.removeAllRanges()

        if (success) {
          return true
        }
      }
    } catch (err) {
      console.warn('Legacy copy method failed:', err)
    }

    return false
  } catch (error) {
    console.error('Legacy copy failed:', error)
    return false
  }
}

/**
 * Test clipboard functionality
 */
export async function testClipboardSupport(): Promise<{
  supported: boolean
  error?: string
  canReadClipboard?: boolean
}> {
  if (!hasNavigatorContext() || !navigator.clipboard) {
    return { supported: false, error: 'Clipboard API not available' }
  }

  try {
    // Test if we can read clipboard (may require permission)
    const canRead = 'readText' in navigator.clipboard

    // Test write permission
    await navigator.clipboard.writeText('test')

    return {
      supported: true,
      canReadClipboard: canRead
    }
  } catch (error) {
    return {
      supported: false,
      error: `Clipboard test failed: ${error}`
    }
  }
}

/**
 * Get clipboard permissions status
 */
export async function getClipboardPermissions(): Promise<{
  granted: boolean
  canRead: boolean
  canWrite: boolean
}> {
  if (!hasNavigatorContext() || !navigator.clipboard || typeof navigator.permissions === 'undefined') {
    return { granted: false, canRead: false, canWrite: false }
  }

  try {
    const permission = await navigator.permissions.query({
      name: 'clipboard-read' as PermissionName
    })

    const canRead = 'readText' in navigator.clipboard
    const canWrite = true // All modern browsers support writing

    return {
      granted: permission.state === 'granted',
      canRead,
      canWrite
    }
  } catch (error) {
    void error
    // Permissions API not supported or other error
    return {
      granted: false,
      canRead: 'readText' in navigator.clipboard,
      canWrite: true
    }
  }
}
