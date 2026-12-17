'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

type ConsentReadyCallback = { CONSENT_API_READY: () => void }

interface GoogleFc {
  callbackQueue: ConsentReadyCallback[]
  showRevocationMessage?: () => void
}

declare global {
  interface Window {
    googlefc?: GoogleFc
  }
}

const linkClass =
  'text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline-offset-4 hover:underline decoration-[var(--cta-lime)] decoration-2 transition-colors cursor-pointer'

export default function PrivacyChoices() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    window.googlefc = window.googlefc || { callbackQueue: [] }

    if (typeof window.googlefc.showRevocationMessage === 'function') {
      setReady(true)
      return
    }

    window.googlefc.callbackQueue = window.googlefc.callbackQueue || []
    window.googlefc.callbackQueue.push({
      CONSENT_API_READY: () => setReady(true),
    })
  }, [])

  if (!ready) {
    return <Link href="/privacy/" className={linkClass}>Privacy Choices</Link>
  }

  return (
    <button
      type="button"
      className={linkClass}
      onClick={() => window.googlefc?.showRevocationMessage?.()}
    >
      Privacy Choices
    </button>
  )
}
