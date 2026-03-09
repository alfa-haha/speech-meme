'use client'

import dynamic from 'next/dynamic'
import { useEffect } from 'react'
import { ToastProvider } from '@/components/ui/Toast'
import { trackEditorEvent } from '@/lib/metrics/events'

const DynamicMemeEditor = dynamic(() => import('@/components/editor/MemeEditor'), {
  ssr: false,
  loading: () => (
    <div className="grid grid-cols-1 gap-4 lg:gap-8 items-start lg:grid-cols-[4fr_6fr]">
      <div className="min-w-0">
        <div className="relative w-full h-[420px] lg:h-[560px] rounded-xl border-2 border-dashed border-gray-600 bg-gray-900/30 overflow-hidden" />
      </div>
      <div className="block">
        <div className="card-primary min-h-[240px] animate-pulse" />
      </div>
    </div>
  ),
})

export default function EditorClient() {
  useEffect(() => {
    trackEditorEvent('editor_view')
  }, [])

  return (
    <ToastProvider>
      <DynamicMemeEditor />
    </ToastProvider>
  )
}
