"use client"

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

// Defer loading of the heavy editor bundle until near viewport
const DynamicMemeEditor = dynamic(() => import('./MemeEditor'), {
  ssr: false,
  // We render our own skeleton until IntersectionObserver triggers
  loading: () => null,
})

function EditorSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:gap-8 items-start lg:grid-cols-[4fr_6fr]">
      <div className="min-w-0">
        <div className="relative w-full h-[420px] lg:h-[560px] rounded-xl border-2 border-dashed border-gray-600 bg-gray-900/30 overflow-hidden" />
      </div>
      <div className="block">
        <div className="card-primary min-h-[240px] animate-pulse" />
      </div>
    </div>
  )
}

export default function EditorLoader() {
  const [inView, setInView] = useState(false)
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (inView) return
    const el = ref.current
    if (!el) return

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setInView(true)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry && entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { rootMargin: '200px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [inView])

  return (
    <div ref={ref}>
      {inView ? <DynamicMemeEditor /> : <EditorSkeleton />}
    </div>
  )
}

