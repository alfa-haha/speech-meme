'use client'

import { useEffect, useState } from 'react'
import * as fabric from 'fabric'
import { Download, Copy, RefreshCw, Sparkles, Smartphone } from 'lucide-react'
import { useToastActions } from '@/components/ui/Toast'
import {
  detectPlatformFeatures,
  PLATFORM_FALLBACK_SNAPSHOT,
  type PlatformDetectionSnapshot
} from '@/lib/compat/featureDetection'
import { exportPNG, downloadImage } from '@/lib/fabric/export'
import { MAX_EXPORT_PX } from '@/lib/config/export'
import { copyPNG, getCopyLimitations } from '@/lib/fabric/clipboard'

interface BottomActionsProps {
  canvas: fabric.Canvas | null
  imageLoaded: boolean
  onClearCanvas: () => void
  className?: string
}

export default function BottomActions({
  canvas,
  imageLoaded,
  onClearCanvas,
  className = ''
}: BottomActionsProps) {
  const [platform, setPlatform] = useState<PlatformDetectionSnapshot>(PLATFORM_FALLBACK_SNAPSHOT)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isCopying, setIsCopying] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const { success, error } = useToastActions()

  useEffect(() => {
    setPlatform(detectPlatformFeatures())
  }, [])

  const { isMobile, canClipboardPNG, isSafari, isWeChat } = platform

  // Check if copy functionality should be available
  const canCopy = canClipboardPNG && !isMobile

  // Handle generate/export
  const handleGenerate = async () => {
    if (!canvas || !imageLoaded || isGenerating) return

    setIsGenerating(true)
    try {
      const result = await exportPNG(canvas, {
        format: 'png',
        multiplier: 2,
        maxWidth: MAX_EXPORT_PX,
        maxHeight: MAX_EXPORT_PX,
        quality: 0.9
      })

      success(`Image generated successfully! (${(result.size / 1024).toFixed(1)}KB)`)
      console.log('Export result:', result)
    } catch (err) {
      error('Failed to generate image. Please try again.')
      console.error('Export error:', err)
    } finally {
      setIsGenerating(false)
    }
  }

  // Handle copy to clipboard
  const handleCopy = async () => {
    if (!canvas || !imageLoaded || isCopying) return

    // Check if copy is supported
    const limitations = getCopyLimitations()
    if (!limitations.supported) {
      error(limitations.reason || 'Copy not supported on this device')
      return
    }

    setIsCopying(true)
    try {
      const result = await exportPNG(canvas, {
        format: 'png',
        multiplier: 2,
        maxWidth: MAX_EXPORT_PX, // Clipboard also capped
        maxHeight: MAX_EXPORT_PX,
        quality: 0.8
      })

      await copyPNG(result.dataUrl, {
        fallbackToDownload: false,
        showErrorMessage: true
      })

      success('Image copied to clipboard! You can paste it in Discord/Reddit.')
    } catch (err) {
      let errorMessage = 'Failed to copy image. Please try again.'

      // Provide platform-specific error messages
      if (isSafari) {
        errorMessage = 'Safari doesn\'t support copying images. Use Download instead.'
      } else if (isWeChat) {
        errorMessage = 'WeChat browser doesn\'t support copying images. Use Download instead.'
      }

      error(errorMessage)
      console.error('Copy error:', err)
    } finally {
      setIsCopying(false)
    }
  }

  // Handle download
  const handleDownload = async () => {
    if (!canvas || !imageLoaded || isDownloading) return

    setIsDownloading(true)
    try {
      const result = await exportPNG(canvas, {
        format: 'png',
        multiplier: 2,
        maxWidth: MAX_EXPORT_PX,
        maxHeight: MAX_EXPORT_PX,
        quality: 0.9
      })

      downloadImage(result)
      success(`Image downloaded successfully! (${(result.size / 1024).toFixed(1)}KB)`)
    } catch (err) {
      error('Failed to download image. Please try again.')
      console.error('Download error:', err)
    } finally {
      setIsDownloading(false)
    }
  }

  // Handle start new with confirmation
  const handleStartNew = () => {
    if (!canvas) return

    // Only show confirmation if there's content on the canvas
    const hasContent = canvas.getObjects().length > 0

    if (hasContent) {
      if (window.confirm('Are you sure you want to start over? This will clear all your work.')) {
        onClearCanvas()
      }
    } else {
      onClearCanvas()
    }
  }

  // Check if buttons should be disabled
  const isDisabled = !canvas || !imageLoaded

  return (
    <div className={`mt-6 ${className}`}>
      {/* Platform indicator for mobile users */}
      {isMobile && (
        <div className="mb-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <div className="flex items-center space-x-2 text-primary text-sm">
            <Smartphone className="w-4 h-4" />
            <span>Mobile device detected - Download button recommended</span>
          </div>
        </div>
      )}

      {/* Main action buttons */}
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        {/* Generate button */}
        <button
          onClick={handleGenerate}
          disabled={isDisabled || isGenerating}
          className={`
            btn-primary flex items-center justify-center px-6 w-full sm:w-auto
            ${isDisabled || isGenerating ? 'opacity-50 cursor-not-allowed' : ''}
          `}
          style={{ minHeight: '56px' }}
        >
          {isGenerating ? (
            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4 mr-2" />
          )}
          {isGenerating ? 'Generating...' : 'Generate'}
        </button>

        {/* Copy button - only show on supported platforms */}
        {canCopy && (
          <button
            onClick={handleCopy}
            disabled={isDisabled || isCopying}
            className={`
              btn-secondary flex items-center justify-center px-6 w-full sm:w-auto
              ${isDisabled || isCopying ? 'opacity-50 cursor-not-allowed' : ''}
            `}
            style={{ minHeight: '48px' }}
          >
            {isCopying ? (
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Copy className="w-4 h-4 mr-2" />
            )}
            {isCopying ? 'Copying...' : 'Copy'}
          </button>
        )}

        {/* Download button */}
        <button
          onClick={handleDownload}
          disabled={isDisabled || isDownloading}
          className={`
            btn-secondary flex items-center justify-center px-6 w-full sm:w-auto
            ${isDisabled || isDownloading ? 'opacity-50 cursor-not-allowed' : ''}
          `}
          style={{ minHeight: '48px' }}
        >
          {isDownloading ? (
            <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Download className="w-4 h-4 mr-2" />
          )}
          {isDownloading ? 'Downloading...' : 'Download'}
        </button>

        {/* Start New button */}
        <button
          onClick={handleStartNew}
          className="btn-secondary flex items-center justify-center px-6 py-3"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Start New
        </button>
      </div>

      {/* Help text */}
      <div className="mt-4 text-center text-xs text-gray-text space-y-1">
        <p>💡 <strong>Desktop users:</strong> Generate → Copy to paste directly into Discord/Reddit</p>
        <p>📱 <strong>Mobile users:</strong> Generate → Download to save to your device</p>
        <p>⚡ Export formats: transparent PNG or static GIF. Static GIF is single-frame only.</p>
      </div>
    </div>
  )
}
