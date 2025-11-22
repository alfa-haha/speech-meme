'use client'

import { useEffect, useState } from 'react'

// Returns true when viewport width is below Tailwind's `sm` (640px)
export function useIsSmallScreen(initial = true): boolean {
  const [isSmall, setIsSmall] = useState<boolean>(initial)

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mql = window.matchMedia('(max-width: 639px)')
    const onChange = (e: MediaQueryListEvent | MediaQueryList) => {
      // Both types provide `matches`
      setIsSmall((e as MediaQueryList).matches)
    }
    // Initialize
    onChange(mql)
    // Listen
    const supportsAddEvent = 'addEventListener' in mql
    if (supportsAddEvent) {
      // modern browsers
      mql.addEventListener('change', onChange as EventListener)
      return () => mql.removeEventListener('change', onChange as EventListener)
    } else {
      // legacy Safari
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const legacyMql: any = mql
      legacyMql.addListener(onChange)
      return () => legacyMql.removeListener(onChange)
    }
  }, [])

  return isSmall
}
