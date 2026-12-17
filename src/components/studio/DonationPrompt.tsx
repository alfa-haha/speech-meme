'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

interface DonationPromptProps {
  isOpen: boolean
  isMobile: boolean
  onSupport: () => void
  onNotNow: () => void
  onDismiss: () => void
}

export default function DonationPrompt({
  isOpen,
  isMobile,
  onSupport,
  onNotNow,
  onDismiss,
}: DonationPromptProps) {
  const primaryButtonRef = useRef<HTMLButtonElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  useEffect(() => {
    if (!mounted || !isOpen) return

    primaryButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onNotNow()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mounted, isOpen, onNotNow])

  if (!mounted || !isOpen) return null

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end justify-center px-4 sm:items-center sm:px-6">
      <button
        type="button"
        aria-label="Close donation prompt"
        data-testid="donation-prompt-backdrop"
        className="absolute inset-0 bg-black/55 backdrop-blur-[6px]"
        onClick={onNotNow}
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="donation-prompt-title"
        className={[
          'relative z-10 w-full border-2 border-[#0B0C10] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[6px_6px_0_#0B0C10]',
          isMobile
            ? 'min-h-[35vh] max-h-[45vh] rounded-t-2xl px-5 pb-6 pt-5'
            : 'max-w-[420px] rounded-2xl px-5 pb-[18px] pt-5',
        ].join(' ')}
      >
        <div className="space-y-0">
          <h2
            id="donation-prompt-title"
            className="font-display text-[20px] font-extrabold leading-[1.3] tracking-[-0.01em] text-[var(--text-primary)]"
          >
            🍰 Made something you like?
          </h2>

          <p className="mt-2 text-[14px] leading-[1.6] text-[var(--text-secondary)]">
            SpeechMeme is free to use. If it made you smile, you can support it with a tiny cake 🍰
          </p>

          <p className="mt-1.5 text-xs leading-5 text-[var(--text-muted)]">
            No paywall. No ads. Just optional support.
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-2.5">
          <button
            ref={primaryButtonRef}
            type="button"
            className="btn-arcade-lime h-11 w-full px-4 text-[15px]"
            onClick={onSupport}
          >
            Support with a tiny cake 🍰
          </button>

          <button
            type="button"
            className="btn-arcade-secondary h-11 w-full px-4 text-[15px]"
            onClick={onNotNow}
          >
            Not now
          </button>

          <button
            type="button"
            className="mt-0.5 text-sm text-[var(--text-muted)] underline decoration-[var(--border-subtle)] underline-offset-4 transition-colors duration-200 hover:text-[var(--text-primary)] cursor-pointer"
            onClick={onDismiss}
          >
            Don&apos;t show again
          </button>
        </div>
      </section>
    </div>,
    document.body,
  )
}
