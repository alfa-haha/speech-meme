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
      className={`fixed bottom-6 right-6 z-50 transition-opacity transition-transform duration-200 rounded-full shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] inline-flex items-center justify-center ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 pointer-events-none translate-y-2'
      }`}
      style={{
        width: 44,
        height: 44,
        background: 'var(--primary-color)',
        color: '#ffffff',
      }}
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  )
}

