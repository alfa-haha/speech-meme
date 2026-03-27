'use client'

type EventParamValue = string | number | boolean | null | undefined

export type EditorEventName =
  | 'editor_view'
  | 'upload_start'
  | 'upload_success'
  | 'style_select'
  | 'download_png'
  | 'download_gif'
  | 'copy_png'

function sanitizeParams(params?: Record<string, EventParamValue>): Record<string, EventParamValue> {
  if (!params) return {}
  const entries = Object.entries(params).filter(([, value]) => value !== undefined)
  return Object.fromEntries(entries)
}

export function trackEditorEvent(
  eventName: EditorEventName,
  params?: Record<string, EventParamValue>
): void {
  const gtag =
    typeof window !== 'undefined'
      ? (window as unknown as {
          gtag?: (command: 'event', eventName: string, params?: Record<string, EventParamValue>) => void
        }).gtag
      : undefined
  if (typeof gtag !== 'function') return

  gtag('event', eventName, {
    event_category: 'editor',
    ...sanitizeParams(params),
  })
}
