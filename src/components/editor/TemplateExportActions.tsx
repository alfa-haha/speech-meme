'use client'

import { useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import * as fabric from 'fabric'
import { RefreshCw } from 'lucide-react'
import { useToastActions } from '@/components/ui/Toast'
import {
  buildTemplateFromCanvas,
  copyTextToClipboard,
  downloadTemplatePreview,
  sanitizeExampleId,
  stringifyTemplate,
} from '@/lib/content/templateExport'

interface TemplateExportActionsProps {
  canvas: fabric.Canvas | null
  disabled?: boolean
}

function getPromptedExampleId(defaultValue: string): string {
  const value = window.prompt('Enter example_id for template export', defaultValue)
  return sanitizeExampleId(value)
}

function getPromptedEditorImagePath(defaultValue: string): string {
  return (window.prompt('Current background is local. Enter editor_img path (e.g. /examples/editor/xxx.webp)', defaultValue) || '').trim()
}

export default function TemplateExportActions({
  canvas,
  disabled = false,
}: TemplateExportActionsProps) {
  const searchParams = useSearchParams()
  const { success, error } = useToastActions()
  const [busy, setBusy] = useState<'template' | 'bundle' | null>(null)

  const isTemplateMode = searchParams.get('template') === '1'
  const defaultExampleId = useMemo(
    () => sanitizeExampleId(searchParams.get('example_id')) || 'new_example',
    [searchParams]
  )

  if (!isTemplateMode) return null

  const resolveExampleId = (): string => {
    const fromQuery = sanitizeExampleId(searchParams.get('example_id'))
    if (fromQuery) return fromQuery
    return getPromptedExampleId(defaultExampleId)
  }

  const buildTemplateWithFallback = (exampleId: string) => {
    try {
      return buildTemplateFromCanvas(canvas!, exampleId)
    } catch (err) {
      const message = err instanceof Error ? err.message : ''
      if (!message.includes('local upload')) {
        throw err
      }

      const suggestedPath = `/examples/editor/${exampleId}_bg.webp`
      const editorImgPath = getPromptedEditorImagePath(suggestedPath)
      if (!editorImgPath) {
        throw new Error('Export cancelled: missing editor_img path.')
      }
      return buildTemplateFromCanvas(canvas!, exampleId, { editorImgPath })
    }
  }

  const handleExportTemplate = async () => {
    if (!canvas || disabled || busy) return
    const exampleId = resolveExampleId()
    if (!exampleId) {
      error('Export cancelled: invalid example_id.')
      return
    }

    try {
      setBusy('template')
      const template = buildTemplateWithFallback(exampleId)
      const json = stringifyTemplate(template)
      await copyTextToClipboard(json)
      success('Template JSON copied to clipboard.')
    } catch (err) {
      console.error(err)
      error(err instanceof Error ? err.message : 'Failed to export template.')
    } finally {
      setBusy(null)
    }
  }

  const handleExportBundle = async () => {
    if (!canvas || disabled || busy) return
    const exampleId = resolveExampleId()
    if (!exampleId) {
      error('Export cancelled: invalid example_id.')
      return
    }

    try {
      setBusy('bundle')
      const template = buildTemplateWithFallback(exampleId)
      const json = stringifyTemplate(template)
      const filename = await downloadTemplatePreview(canvas, exampleId)
      await copyTextToClipboard(json)
      success(`Downloaded ${filename} and copied template JSON.`)
    } catch (err) {
      console.error(err)
      error(err instanceof Error ? err.message : 'Failed to export bundle.')
    } finally {
      setBusy(null)
    }
  }

  const isDisabled = disabled || !canvas || busy !== null

  return (
    <>
      <button
        onClick={handleExportTemplate}
        disabled={isDisabled}
        className={`btn-secondary btn-outline btn-mobile-compact text-[11px] sm:text-xs whitespace-nowrap tracking-tight ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        style={{ minWidth: 0 }}
      >
        {busy === 'template' ? <RefreshCw className="w-3 h-3 mr-1 animate-spin" /> : null}
        Export Template
      </button>
      <button
        onClick={handleExportBundle}
        disabled={isDisabled}
        className={`btn-secondary btn-outline btn-mobile-compact text-[11px] sm:text-xs whitespace-nowrap tracking-tight ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        style={{ minWidth: 0 }}
      >
        {busy === 'bundle' ? <RefreshCw className="w-3 h-3 mr-1 animate-spin" /> : null}
        Export Bundle
      </button>
    </>
  )
}
