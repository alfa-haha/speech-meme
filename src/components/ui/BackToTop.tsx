'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop
      setVisible(y > 300)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTop = () => {
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch {
      window.scrollTo(0, 0)
    }
  }

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={scrollTop}
      className={`fixed bottom-6 right-6 z-50 h-11 w-11 rounded-full border-2 border-[#0B0C10] bg-[var(--cta-lime)] text-[#0B0C10] shadow-[0_3px_0_#0B0C10] hover:bg-[var(--cta-lime-hover)] hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-[0_1px_0_#0B0C10] transition-all duration-200 focus-ring inline-flex items-center justify-center cursor-pointer ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 pointer-events-none translate-y-2'
      }`}
    >
      <ArrowUp className="w-5 h-5" strokeWidth={2.5} />
    </button>
  )
}

