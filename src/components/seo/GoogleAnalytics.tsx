'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

type Gtag = {
  (command: 'js', date: Date): void
  (
    command: 'config',
    targetId: string,
    config?: Record<string, unknown>
  ): void
  (command: 'event', action: string, params?: Record<string, unknown>): void
}

declare global {
  interface Window {
    gtag?: Gtag
  }
}

export default function GoogleAnalytics() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const isFirst = useRef(true)

  useEffect(() => {
    if (!GA_ID) return

    const query = searchParams?.toString()
    const url = `${pathname}${query ? `?${query}` : ''}`

    // Skip duplicate on very first render if GA already auto-sent
    if (isFirst.current) {
      isFirst.current = false
    }

    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('config', GA_ID, {
        page_path: url,
      })
    }
  }, [pathname, searchParams])

  return null
}
