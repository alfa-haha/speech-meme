'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, Link as LinkIcon, Share2, X } from 'lucide-react'
import { trackEditorEvent } from '@/lib/metrics/events'
import {
  buildSocialShareUrls,
  canUseNativeUrlShare,
  triggerNativeUrlShare,
  type ShareSurface,
} from '@/lib/share/shareUrl'

interface ShareModalProps {
  isOpen: boolean
  onClose: () => void
  url: string
  title: string
  surface: ShareSurface
  mode?: string
  presetSlug?: string
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function RedditIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.38-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .55.01.18.01.42-.07.65.5.24.58.82 2 .89 2.14.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
    </svg>
  )
}

function TelegramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  )
}

export default function ShareModal({
  isOpen,
  onClose,
  url,
  title,
  surface,
  mode,
  presetSlug,
}: ShareModalProps) {
  const copyButtonRef = useRef<HTMLButtonElement>(null)
  const copyTimerRef = useRef<number | null>(null)
  const [mounted, setMounted] = useState(false)
  const [copied, setCopied] = useState(false)
  const [hasNativeShare, setHasNativeShare] = useState(false)

  const shareUrls = useMemo(() => buildSocialShareUrls(url, title), [url, title])

  useEffect(() => {
    setMounted(true)
    setHasNativeShare(canUseNativeUrlShare())
    return () => {
      setMounted(false)
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!isOpen) {
      setCopied(false)
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
        copyTimerRef.current = null
      }
      return
    }
    if (!mounted) return

    setHasNativeShare(canUseNativeUrlShare())
    copyButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, mounted, onClose])

  if (!mounted || !isOpen) return null

  const trackAction = (channel: 'copy_link' | 'x' | 'reddit' | 'whatsapp' | 'telegram' | 'native') => {
    trackEditorEvent('share_action', {
      channel,
      surface,
      ...(mode ? { mode } : {}),
      ...(presetSlug ? { preset_slug: presetSlug } : {}),
    })
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      trackAction('copy_link')
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current)
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false)
        copyTimerRef.current = null
      }, 1800)
    } catch {
      // Ignore clipboard write failure in restricted contexts
    }
  }

  const handleNativeShare = async () => {
    const outcome = await triggerNativeUrlShare({ url, title })
    if (outcome === 'shared') {
      trackAction('native')
    }
  }

  const channels = [
    { id: 'x' as const, label: 'X', href: shareUrls.x, icon: <XIcon /> },
    { id: 'reddit' as const, label: 'Reddit', href: shareUrls.reddit, icon: <RedditIcon /> },
    { id: 'whatsapp' as const, label: 'WhatsApp', href: shareUrls.whatsapp, icon: <WhatsAppIcon /> },
    { id: 'telegram' as const, label: 'Telegram', href: shareUrls.telegram, icon: <TelegramIcon /> },
  ]

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:px-6">
      <button
        type="button"
        aria-label="Close share dialog backdrop"
        className="absolute inset-0 bg-black/55 backdrop-blur-[6px]"
        onClick={onClose}
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-modal-title"
        className="relative z-10 w-full max-w-[440px] rounded-t-2xl border-2 border-[#0B0C10] bg-[var(--bg-card)] px-5 pb-6 pt-5 text-[var(--text-primary)] shadow-[6px_6px_0_#0B0C10] sm:rounded-2xl"
      >
        <div className="flex items-center justify-between gap-3">
          <h2
            id="share-modal-title"
            className="font-display text-lg font-extrabold tracking-tight text-[var(--text-primary)]"
          >
            Share this page
          </h2>
          <button
            type="button"
            aria-label="Close share dialog"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-tray)] text-[var(--text-secondary)] transition-colors hover:border-[#0B0C10] hover:text-[var(--text-primary)] cursor-pointer focus-ring"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <input
            type="text"
            aria-label="Page link"
            value={url}
            readOnly
            onFocus={(event) => event.currentTarget.select()}
            className="h-10 min-w-0 flex-1 rounded-xl border-2 border-[var(--border-subtle)] bg-[var(--bg-tray)] px-3 font-mono text-xs text-[var(--text-primary)] focus:border-[#0B0C10] focus:outline-none"
          />
          <button
            ref={copyButtonRef}
            type="button"
            onClick={handleCopyLink}
            className={
              copied
                ? 'inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl border-2 border-[#0B0C10] bg-[var(--accent-mint)] px-3.5 font-display text-xs font-extrabold text-[#0B0C10] shadow-[0_3px_0_#0B0C10] cursor-pointer focus-ring'
                : 'btn-arcade-lime h-10 shrink-0 !shadow-[0_3px_0_#0B0C10] px-3.5 text-xs whitespace-nowrap focus-ring'
            }
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <LinkIcon className="h-3.5 w-3.5" />}
            {copied ? 'Copied!' : 'Copy Link'}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {channels.map((channel) => (
            <a
              key={channel.id}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer nofollow"
              onClick={() => trackAction(channel.id)}
              className="btn-arcade-secondary h-11 flex-row gap-2 px-2 py-1.5 text-[11px] font-bold sm:h-16 sm:flex-col sm:gap-1 focus-ring"
            >
              {channel.icon}
              <span>{channel.label}</span>
            </a>
          ))}
        </div>

        {hasNativeShare ? (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] underline decoration-[var(--border-subtle)] underline-offset-4 transition-colors hover:text-[var(--text-primary)] hover:decoration-[var(--cta-lime)] cursor-pointer focus-ring rounded-md px-1 py-0.5"
            >
              <Share2 className="h-3.5 w-3.5" />
              More sharing options…
            </button>
          </div>
        ) : null}
      </section>
    </div>,
    document.body,
  )
}
