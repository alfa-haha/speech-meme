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
          'relative z-10 w-full border border-white/8 text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)]',
          'bg-[linear-gradient(145deg,#1a1a2e,#22223b)]',
          isMobile
            ? 'min-h-[35vh] max-h-[45vh] rounded-t-2xl px-5 pb-6 pt-5'
            : 'max-w-[420px] rounded-2xl px-5 pb-[18px] pt-5',
        ].join(' ')}
      >
        <div className="space-y-0">
          <h2
            id="donation-prompt-title"
            className="text-[20px] font-semibold leading-[1.3] tracking-[-0.01em]"
          >
            🍰 Made something you like?
          </h2>

          <p className="mt-2 text-[14px] leading-[1.6] text-white/80">
            SpeechMeme is free to use. If it made you smile, you can support it with a tiny cake 🍰
          </p>

          <p className="mt-1.5 text-xs leading-5 text-white/50">
            No paywall. No ads. Just optional support.
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-2.5">
          <button
            ref={primaryButtonRef}
            type="button"
            className={[
              'flex h-11 w-full items-center justify-center rounded-[10px] px-4 text-[15px] font-semibold tracking-[0.2px] text-white',
              'bg-[linear-gradient(135deg,#6C63FF,#8A7DFF)]',
              'shadow-[0_10px_30px_rgba(108,99,255,0.28)] transition-all duration-200 ease-out',
              'hover:-translate-y-px hover:shadow-[0_6px_20px_rgba(108,99,255,0.4)]',
            ].join(' ')}
            onClick={onSupport}
          >
            Support with a tiny cake 🍰
          </button>

          <button
            type="button"
            className="flex h-11 w-full items-center justify-center rounded-[10px] border border-white/12 bg-white/[0.03] px-4 text-[15px] font-medium text-white/92 transition-colors duration-200 hover:bg-white/[0.06]"
            onClick={onNotNow}
          >
            Not now
          </button>

          <button
            type="button"
            className="mt-0.5 text-sm text-white/70 underline decoration-white/35 underline-offset-4 transition-colors duration-200 hover:text-white"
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
