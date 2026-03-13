'use client'

import dynamic from 'next/dynamic'
import { useEffect, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { ToastProvider } from '@/components/ui/Toast'
import { trackEditorEvent } from '@/lib/metrics/events'
import { getExampleTemplate, getExampleTrackingParams } from '@/lib/content/examples'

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
  const searchParams = useSearchParams()
  const exampleId = searchParams.get('example_id')
  const initialTemplate = useMemo(
    () => (searchParams.get('src') === 'examples' && exampleId ? getExampleTemplate(exampleId) : undefined),
    [exampleId, searchParams]
  )
  const trackingParams = useMemo(() => getExampleTrackingParams(exampleId), [exampleId])

  useEffect(() => {
    trackEditorEvent('editor_view', trackingParams)
  }, [trackingParams])

  return (
    <ToastProvider>
      <DynamicMemeEditor initialTemplate={initialTemplate} />
    </ToastProvider>
  )
}
