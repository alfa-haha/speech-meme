/**
 * Platform and feature detection utilities
 */

const MOBILE_REGEX = /Mobi|Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i
const SAFARI_REGEX = /^((?!chrome|android).)*safari/i
const WECHAT_REGEX = /MicroMessenger/i

export interface PlatformDetectionSnapshot {
  isMobile: boolean
  isSafari: boolean
  isWeChat: boolean
  canClipboardPNG: boolean
  canShareFiles: boolean
  userAgent: string
  supportsDownload: boolean
  supportsFileAPI: boolean
  supportsCanvas: boolean
  localStorage: boolean
  sessionStorage: boolean
}

export const PLATFORM_FALLBACK_SNAPSHOT: PlatformDetectionSnapshot = {
  isMobile: false,
  isSafari: false,
  isWeChat: false,
  canClipboardPNG: false,
  canShareFiles: false,
  userAgent: '',
  supportsDownload: false,
  supportsFileAPI: false,
  supportsCanvas: false,
  localStorage: false,
  sessionStorage: false
}

function hasNavigator(): boolean {
  return typeof navigator !== 'undefined'
}

function hasWindow(): boolean {
  return typeof window !== 'undefined'
}

function hasDocument(): boolean {
  return typeof document !== 'undefined'
}

/**
 * Compute platform characteristics. Returns conservative defaults when
 * executing in a non-browser environment (e.g. during SSR).
 */
export function detectPlatformFeatures(): PlatformDetectionSnapshot {
  if (!hasNavigator()) {
    return { ...PLATFORM_FALLBACK_SNAPSHOT }
  }

  const ua = navigator.userAgent || ''
  const isMobile = MOBILE_REGEX.test(ua)
  const isSafari = SAFARI_REGEX.test(ua)
  const isWeChat = WECHAT_REGEX.test(ua)
  const clipboardPNG =
    hasWindow() &&
    !!navigator.clipboard &&
    typeof navigator.clipboard.write === 'function' &&
    'ClipboardItem' in window &&
    !isMobile &&
    !isWeChat

  const canShareFiles = (() => {
    if (isWeChat || typeof navigator.share !== 'function' || typeof File !== 'function') {
      return false
    }
    if (typeof navigator.canShare !== 'function') {
      return true
    }
    try {
      return navigator.canShare({
        files: [new File([''], 'speechmeme.png', { type: 'image/png' })],
      })
    } catch {
      return false
    }
  })()

  return {
    isMobile,
    isSafari,
    isWeChat,
    canClipboardPNG: clipboardPNG,
    canShareFiles,
    userAgent: ua,
    supportsDownload: hasDocument() ? 'download' in document.createElement('a') : false,
    supportsFileAPI: typeof File !== 'undefined' && typeof FileReader !== 'undefined',
    supportsCanvas: typeof HTMLCanvasElement !== 'undefined',
    localStorage: hasWindow() && 'localStorage' in window,
    sessionStorage: hasWindow() && 'sessionStorage' in window
  }
}

// Convenience accessors that remain safe during SSR.
export function isMobileDevice(): boolean {
  return detectPlatformFeatures().isMobile
}

export function isSafariBrowser(): boolean {
  return detectPlatformFeatures().isSafari
}

export function isWeChatBrowser(): boolean {
  return detectPlatformFeatures().isWeChat
}

export function supportsClipboardPNG(): boolean {
  return detectPlatformFeatures().canClipboardPNG
}

// Get browser information
export function getBrowserInfo() {
  const snapshot = detectPlatformFeatures()
  return {
    isMobile: snapshot.isMobile,
    isSafari: snapshot.isSafari,
    isWeChat: snapshot.isWeChat,
    canClipboardPNG: snapshot.canClipboardPNG,
    userAgent: snapshot.userAgent,
    supportsDownload: snapshot.supportsDownload,
    supportsFileAPI: snapshot.supportsFileAPI,
    supportsCanvas: snapshot.supportsCanvas
  }
}

/**
 * Get platform-specific recommendations
 */
export function getPlatformRecommendations(snapshot?: PlatformDetectionSnapshot) {
  const features = snapshot ?? detectPlatformFeatures()
  const recommendations: string[] = []

  if (features.isMobile) {
    recommendations.push(
      features.canShareFiles
        ? 'Use Share on mobile to send PNG or GIF files directly to chat apps'
        : 'Use Download instead of Copy on mobile devices'
    )
  }

  if (features.isSafari && !features.canClipboardPNG) {
    recommendations.push('Safari may have limited clipboard support - use Download')
  }

  if (features.isWeChat) {
    recommendations.push('WeChat browser has restrictions - use Download')
  }

  if (!features.localStorage) {
    recommendations.push('Settings won\'t be saved - localStorage not available')
  }

  return recommendations
}
