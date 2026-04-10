'use client'

import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import * as fabric from 'fabric'
import { Copy, Download, RefreshCw } from 'lucide-react'
import { useToastActions } from '@/components/ui/Toast'
import {
  detectPlatformFeatures,
  PLATFORM_FALLBACK_SNAPSHOT,
  type PlatformDetectionSnapshot
} from '@/lib/compat/featureDetection'
import { copyPNG, getCopyLimitations } from '@/lib/fabric/clipboard'
import { downloadImage, exportGIFSingleFrame, exportPNG } from '@/lib/fabric/export'
import { MAX_EXPORT_PX } from '@/lib/config/export'
import { trackEditorEvent } from '@/lib/metrics/events'
import { getExampleTrackingParams } from '@/lib/content/examples'
import { useIsSmallScreen } from '@/lib/hooks/useMedia'
import { useDonationPrompt } from '@/lib/hooks/useDonationPrompt'
import DonationPrompt from './DonationPrompt'
import TemplateExportActions from './TemplateExportActions'

interface EditorExportActionsProps {
  canvas: fabric.Canvas | null
  disabled?: boolean
  activeTab: 'bubble' | 'text'
}

export default function EditorExportActions({
  canvas,
  disabled = false,
  activeTab,
}: EditorExportActionsProps) {
  const searchParams = useSearchParams()
  const { error, success } = useToastActions()
  const [platform, setPlatform] = useState<PlatformDetectionSnapshot>(PLATFORM_FALLBACK_SNAPSHOT)
  const [busy, setBusy] = useState<'png' | 'gif' | 'copy' | null>(null)
  const donationPrompt = useDonationPrompt()
  const isMobilePrompt = useIsSmallScreen(true)

  useEffect(() => {
    setPlatform(detectPlatformFeatures())
  }, [])

  const canCopy = platform.canClipboardPNG && !platform.isMobile
  const metricSource = activeTab === 'bubble' ? 'bubble_panel' : 'text_panel'
  const exampleTrackingParams = useMemo(
    () => (searchParams.get('src') === 'examples' ? getExampleTrackingParams(searchParams.get('example_id')) : undefined),
    [searchParams]
  )

  const isDisabled = disabled || !canvas
  const secondaryExportButtonClass = [
    'group',
    'btn-secondary',
    'btn-outline',
    'btn-mobile-compact',
    'text-sm',
    'whitespace-nowrap',
    'tracking-tight',
    'md:min-w-0',
    'md:px-3',
    'transition-all',
    'duration-200',
    'ease-out',
    'hover:-translate-y-px',
    'hover:!border-primary/50',
    'hover:!bg-primary/10',
    'hover:text-white',
    'hover:shadow-[0_8px_24px_rgba(108,99,255,0.16)]',
  ].join(' ')

  const handlePNGDownload = async () => {
    if (!canvas || isDisabled || busy) return

    try {
      setBusy('png')
      const result = await exportPNG(canvas, {
        format: 'png',
        multiplier: 2,
        maxWidth: MAX_EXPORT_PX,
        maxHeight: MAX_EXPORT_PX,
        quality: 0.9,
      })
      downloadImage(result)
      donationPrompt.notifySuccessfulExport()
      trackEditorEvent('download_png', { source: metricSource, ...exampleTrackingParams })
      success(`PNG downloaded! ${(result.size / 1024).toFixed(1)}KB`)
    } catch (err) {
      console.error(err)
      error('Failed to download PNG.')
    } finally {
      setBusy(null)
    }
  }

  const handleGIFExport = async () => {
    if (!canvas || isDisabled || busy) return

    try {
      setBusy('gif')
      const result = await exportGIFSingleFrame(canvas, {
        multiplier: 2,
        maxWidth: MAX_EXPORT_PX,
        maxHeight: MAX_EXPORT_PX,
      })
      downloadImage(result)
      donationPrompt.notifySuccessfulExport()
      trackEditorEvent('download_gif', { source: metricSource, ...exampleTrackingParams })
      success(`Static GIF exported! ${(result.size / 1024).toFixed(1)}KB`)
    } catch (err) {
      console.error(err)
      error('Failed to export static GIF.')
    } finally {
      setBusy(null)
    }
  }

  const handlePNGCopy = async () => {
    if (!canvas || isDisabled || busy) return

    const limitations = getCopyLimitations()
    if (!limitations.supported) {
      error(limitations.reason || 'Copy PNG is not supported on this device')
      return
    }

    try {
      setBusy('copy')
      const result = await exportPNG(canvas, {
        format: 'png',
        multiplier: 2,
        maxWidth: MAX_EXPORT_PX,
        maxHeight: MAX_EXPORT_PX,
        quality: 0.85,
      })
      await copyPNG(result.dataUrl)
      trackEditorEvent('copy_png', { source: metricSource, ...exampleTrackingParams })
      success('PNG copied to clipboard.')
    } catch (err) {
      console.error(err)
      error('Failed to copy PNG. Use Download PNG instead.')
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="mt-6 space-y-3 border-t border-white/10 pt-4">
      <div className="flex flex-col gap-3 md:grid md:grid-cols-3">
        <button
          onClick={handlePNGDownload}
          disabled={isDisabled || busy !== null}
          className={`btn-primary btn-mobile-compact text-sm whitespace-nowrap tracking-tight md:min-w-0 md:px-3 ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {busy === 'png' ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
          Download PNG
        </button>

        <button
          onClick={handleGIFExport}
          disabled={isDisabled || busy !== null}
          className={`${secondaryExportButtonClass} ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
          title="Static GIF is single-frame only."
        >
          {busy === 'gif' ? (
            <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Download className="mr-2 h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
          )}
          Export Static GIF
        </button>

        <button
          onClick={handlePNGCopy}
          disabled={isDisabled || busy !== null || !canCopy}
          title={canCopy ? undefined : 'Copy PNG is only available on supported desktop browsers.'}
          className={`${secondaryExportButtonClass} ${(isDisabled || !canCopy) ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {busy === 'copy' ? (
            <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Copy className="mr-2 h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
          )}
          Copy PNG
        </button>
      </div>

      <p className="text-xs text-gray-text">
        PNG is best for clean quality and transparent overlays. Static GIF is single-frame only and works well for
        Discord saving, favorites, and quick chat reuse.
      </p>

      <TemplateExportActions canvas={canvas} disabled={disabled} />

      <DonationPrompt
        isOpen={donationPrompt.isOpen}
        isMobile={isMobilePrompt}
        onSupport={() => {
          window.open('https://ko-fi.com/alfahaha', '_blank', 'noopener,noreferrer')
          donationPrompt.markDonated()
        }}
        onNotNow={donationPrompt.dismissNotNow}
        onDismiss={donationPrompt.dismissFor60Days}
      />
    </div>
  )
}
