'use client'

import { useEffect, useRef, useState } from 'react'
import {
  incrementExportSuccessCount,
  isDonationPromptEligible,
  markDonationPromptAction,
  markDonationPromptSessionClosed,
} from '@/lib/store/donationPrompt'

const OPEN_DELAY_MS = 1000

export function useDonationPrompt() {
  const [isOpen, setIsOpen] = useState(false)
  const timerRef = useRef<number | null>(null)
  const scheduledRef = useRef(false)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
    scheduledRef.current = false
  }

  const closeWithAction = (action: 'not_now' | 'dismiss_60d' | 'donated') => {
    clearTimer()
    markDonationPromptAction(action)
    markDonationPromptSessionClosed()
    setIsOpen(false)
  }

  const notifySuccessfulExport = () => {
    incrementExportSuccessCount()

    if (isOpen || scheduledRef.current || !isDonationPromptEligible()) {
      return
    }

    scheduledRef.current = true
    timerRef.current = window.setTimeout(() => {
      scheduledRef.current = false

      if (!isDonationPromptEligible()) {
        return
      }

      setIsOpen(true)
    }, OPEN_DELAY_MS)
  }

  return {
    isOpen,
    notifySuccessfulExport,
    dismissNotNow: () => closeWithAction('not_now'),
    dismissFor60Days: () => closeWithAction('dismiss_60d'),
    markDonated: () => closeWithAction('donated'),
  }
}
