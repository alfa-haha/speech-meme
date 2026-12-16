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

export function isCopySupported(): boolean {
  const snapshot = detectPlatformFeatures()
  return snapshot.canClipboardPNG && !snapshot.isMobile
}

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
      suggestion: 'Use the Download button instead',
    }
  }

  if (snapshot.isMobile) {
    return {
      supported: false,
      reason: "Mobile browsers don't support copying images to clipboard",
      suggestion: 'Use the Download button instead',
    }
  }

  if (!('ClipboardItem' in window)) {
    return {
      supported: false,
      reason: "Browser doesn't support Clipboard API",
      suggestion: 'Use the Download button instead',
    }
  }

  if (!navigator.clipboard) {
    return {
      supported: false,
      reason: 'Clipboard API not available',
      suggestion: 'Use the Download button instead',
    }
  }

  if (snapshot.isSafari) {
    return {
      supported: false,
      reason: 'Safari has limited clipboard support for images',
      suggestion: 'Use the Download button instead',
    }
  }

  if (snapshot.isWeChat) {
    return {
      supported: false,
      reason: 'WeChat browser blocks clipboard access',
      suggestion: 'Use the Download button instead',
    }
  }

  if (!snapshot.canClipboardPNG) {
    return {
      supported: false,
      reason: 'Clipboard image support is unavailable',
      suggestion: 'Use the Download button instead',
    }
  }

  return { supported: true }
}

export async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  const response = await fetch(dataUrl)
  return response.blob()
}

export async function copyBlobToClipboard(
  blob: Blob,
  options: CopyOptions = {},
): Promise<void> {
  const { showErrorMessage = true } = options
  const limitations = getCopyLimitations()
  if (!limitations.supported) {
    const error = new Error(limitations.reason || 'Copy not supported')
    if (showErrorMessage && limitations.suggestion) {
      console.warn(`${error.message}. ${limitations.suggestion}`)
    }
    throw error
  }

  const clipboardItem = new ClipboardItem({
    [blob.type || 'image/png']: blob,
  })
  await navigator.clipboard.write([clipboardItem])
}

export async function copyPNG(
  dataUrl: string,
  options: CopyOptions = {},
): Promise<void> {
  const blob = await dataUrlToBlob(dataUrl)
  await copyBlobToClipboard(blob, options)
}
