'use client'

import { useEffect, useState } from 'react'
import { Check, Copy, Download, Link as LinkIcon, RefreshCw, Sparkles } from 'lucide-react'
import { useToastActions } from '@/components/ui/Toast'
import {
  detectPlatformFeatures,
  PLATFORM_FALLBACK_SNAPSHOT,
  type PlatformDetectionSnapshot,
} from '@/lib/compat/featureDetection'
import { copyBlobToClipboard, getCopyLimitations } from '@/lib/export/clipboard'
import {
  downloadExportResult,
  exportStudioPNG,
  exportStudioStaticGIF,
} from '@/lib/studio/export'
import { exportStudioAnimatedGIF } from '@/lib/studio/gifPipeline'
import type { StudioDocumentState } from '@/lib/studio/types'
import { trackEditorEvent } from '@/lib/metrics/events'

interface StudioExportBarProps {
  state: StudioDocumentState
  presetSlug: string
  primaryExport: 'png' | 'gif'
}

export default function StudioExportBar({
  state,
  presetSlug,
  primaryExport,
}: StudioExportBarProps) {
  const { error, success } = useToastActions()
  const [platform, setPlatform] = useState<PlatformDetectionSnapshot>(PLATFORM_FALLBACK_SNAPSHOT)
  const [busy, setBusy] = useState<'png' | 'gif' | 'copy' | null>(null)
  const [gifProgress, setGifProgress] = useState<number | null>(null)
  const [justExported, setJustExported] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)

  useEffect(() => {
    setPlatform(detectPlatformFeatures())
  }, [])

  const isEmpty = state.media.kind === 'empty'
  const isAnimatedGif = state.media.kind === 'gif' && state.media.frames.length > 1
  const canCopy = platform.canClipboardPNG && !platform.isMobile
  const preferGif =
    state.mode === 'discord-cutout' || primaryExport === 'gif' || isAnimatedGif

  const handleDownloadPNG = async () => {
    if (busy || isEmpty) return
    try {
      setBusy('png')
      const res = await exportStudioPNG(state, 2)
      downloadExportResult(res)
      setJustExported(true)
      trackEditorEvent('export_png', {
        mode: state.mode,
        media_kind: state.media.kind,
        bubble_count: state.bubbles.length,
        preset_slug: presetSlug,
      })
      success(`Saved ${res.filename} (${(res.size / 1024).toFixed(1)}KB)`)
    } catch (err) {
      console.error(err)
      error('Failed to export PNG.')
    } finally {
      setBusy(null)
    }
  }

  const handleExportGIF = async () => {
    if (busy || isEmpty) return
    try {
      setBusy('gif')
      const isAnimated = state.media.kind === 'gif' && state.media.frames.length > 1
      if (isAnimated) {
        setGifProgress(0)
      }
      const res = isAnimated
        ? await exportStudioAnimatedGIF(state, (pct) => setGifProgress(pct))
        : await exportStudioStaticGIF(state)
      downloadExportResult(res)
      setJustExported(true)
      trackEditorEvent('export_gif', {
        mode: state.mode,
        media_kind: state.media.kind,
        bubble_count: state.bubbles.length,
        preset_slug: presetSlug,
      })
      success(`Saved ${res.filename} (${(res.size / 1024).toFixed(1)}KB)`)
    } catch (err) {
      console.error(err)
      error('Failed to export Discord GIF.')
    } finally {
      setGifProgress(null)
      setBusy(null)
    }
  }

  const handleCopyPNG = async () => {
    if (busy || isEmpty) return
    const limitations = getCopyLimitations()
    if (!limitations.supported) {
      error(limitations.reason || 'Copy PNG is not supported on this device')
      return
    }
    try {
      setBusy('copy')
      const res = await exportStudioPNG(state, 2)
      await copyBlobToClipboard(res.blob)
      setJustExported(true)
      trackEditorEvent('copy_png', {
        mode: state.mode,
        media_kind: state.media.kind,
        bubble_count: state.bubbles.length,
        preset_slug: presetSlug,
      })
      success('PNG copied to clipboard!')
    } catch (err) {
      console.error(err)
      error('Failed to copy PNG. Use Download PNG instead.')
    } finally {
      setBusy(null)
    }
  }

  const handleCopyToolLink = async () => {
    try {
      const url = typeof window !== 'undefined' ? window.location.href : 'https://speechmeme.org/'
      await navigator.clipboard.writeText(url)
      setCopiedLink(true)
      window.setTimeout(() => setCopiedLink(false), 1800)
    } catch {
      // ignore
    }
  }

  return (
    <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-3.5">
      {isEmpty ? (
        <p className="text-center text-[11px] font-medium text-[var(--text-muted)]">
          Drop or paste an image on the left to export
        </p>
      ) : null}

      {preferGif ? (
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={handleExportGIF}
            disabled={busy !== null || isEmpty}
            className="btn-arcade-discord h-11 w-full px-3 py-2 text-sm whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:transform-none disabled:hover:shadow-[0_4px_0_#0B0C10]"
          >
            {busy === 'gif' ? (
              <RefreshCw className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            {busy === 'gif' && gifProgress !== null
              ? `Encoding GIF ${gifProgress}%...`
              : 'Export Discord GIF'}
          </button>
          <p className="text-center text-[11px] text-[var(--text-muted)]">
            ⭐ GIF format can be favorited on Discord
          </p>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleDownloadPNG}
          disabled={busy !== null || isEmpty}
          className="btn-arcade-lime h-11 w-full px-3 py-2 text-sm whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:transform-none disabled:hover:shadow-[0_4px_0_#0B0C10]"
        >
          {busy === 'png' ? (
            <RefreshCw className="h-4 w-4 animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          Download PNG
        </button>
      )}

      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleCopyPNG}
          disabled={busy !== null || isEmpty || !canCopy}
          title={canCopy ? undefined : 'Copy PNG is available on desktop browsers.'}
          className="btn-arcade-secondary h-9 px-2 py-1.5 text-xs whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:transform-none disabled:hover:shadow-[0_3px_0_#0B0C10]"
        >
          {busy === 'copy' ? (
            <RefreshCw className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          Copy PNG
        </button>

        {preferGif ? (
          <button
            type="button"
            onClick={handleDownloadPNG}
            disabled={busy !== null || isEmpty}
            className="btn-arcade-lime !shadow-[0_3px_0_#0B0C10] h-9 px-2 py-1.5 text-xs whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:transform-none"
          >
            {busy === 'png' ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            Download PNG
          </button>
        ) : (
          <button
            type="button"
            onClick={handleExportGIF}
            disabled={busy !== null || isEmpty}
            className="btn-arcade-discord !shadow-[0_3px_0_#0B0C10] h-9 px-2 py-1.5 text-xs whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:transform-none"
          >
            {busy === 'gif' ? (
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Sparkles className="h-3.5 w-3.5" />
            )}
            {busy === 'gif' && gifProgress !== null ? `${gifProgress}%` : 'Discord GIF'}
          </button>
        )}
      </div>

      {justExported ? (
        <div className="flex items-center justify-between rounded-xl border-2 border-[var(--accent-mint)]/50 bg-[var(--bg-tray)] px-2.5 py-2 text-[11px] text-[var(--text-primary)]">
          <span>Press Ctrl+V to edit next</span>
          <button
            type="button"
            onClick={handleCopyToolLink}
            className="inline-flex items-center gap-1 font-bold text-[var(--text-primary)] underline decoration-[var(--cta-lime)] decoration-2 underline-offset-2 hover:opacity-80 cursor-pointer"
          >
            {copiedLink ? <Check className="h-3 w-3" /> : <LinkIcon className="h-3 w-3" />}
            {copiedLink ? 'Copied' : 'Copy Tool Link'}
          </button>
        </div>
      ) : null}
    </div>
  )
}
