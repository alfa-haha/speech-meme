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
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Close donation prompt"
        data-testid="donation-prompt-backdrop"
        className="absolute inset-0 bg-black/40"
        onClick={onNotNow}
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="donation-prompt-title"
        className={[
          'relative z-10 w-full border border-white/10 bg-[#17181c] text-white shadow-2xl',
          isMobile
            ? 'min-h-[35vh] max-h-[45vh] rounded-t-2xl px-5 pb-6 pt-5'
            : 'max-w-[420px] rounded-2xl px-6 py-6',
        ].join(' ')}
      >
        <h2 id="donation-prompt-title" className="text-xl font-semibold">
          Made something you like?
        </h2>

        <p className="mt-3 text-sm text-gray-200">
          SpeechMeme is free to use. If it made you smile, you can support it with a tiny cake 🍰
        </p>

        <p className="mt-2 text-xs uppercase tracking-[0.2em] text-gray-400">
          No paywall. No ads. Just optional support.
        </p>

        <div className="mt-5 flex flex-col gap-3">
          <button
            ref={primaryButtonRef}
            type="button"
            className="btn-primary w-full justify-center"
            onClick={onSupport}
          >
            Support with a tiny cake 🍰
          </button>

          <button
            type="button"
            className="btn-secondary btn-outline w-full justify-center"
            onClick={onNotNow}
          >
            Not now
          </button>

          <button
            type="button"
            className="text-sm text-gray-300 underline underline-offset-4"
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
