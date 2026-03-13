import * as fabric from 'fabric'
import { exportPNG } from '@/lib/fabric/export'
import { MAX_EXPORT_PX } from '@/lib/config/export'
import { getBubblesFromCanvas, type BubbleStyle } from '@/lib/fabric/bubble'
import { getBackgroundBounds } from '@/lib/fabric/textBounds'
import { TEXT_PRESETS, type TextPresetId } from '@/lib/presets'
import type {
  BubbleStyleId,
  ExampleCaption,
  ExampleCategoryId,
  ExampleIntent,
  ExamplePrimaryMode,
} from './examples'
import { BUBBLE_STYLE_IDS, isBubbleStyleId } from './examples'

type BackgroundImage = fabric.Image & {
  smSourcePath?: string
}

type BubbleImage = fabric.Image & {
  smPosition?: 'top' | 'bottom'
}

type SlotTextbox = fabric.Textbox & {
  smTextSlot?: 'single' | 'top' | 'bottom'
  smSizeLevel?: 'S' | 'M' | 'L'
  smPresetId?: string
}

type BubbleSnapshot = {
  styleId: BubbleStyleId
  styleGroup: BubbleStyle
  transparent: boolean
  position: 'top' | 'bottom'
  left: number
}

type CaptionSnapshot = {
  slot: 'single' | 'top' | 'bottom'
  text: string
  preset: TextPresetId
  sizeLevel: 's' | 'm' | 'l'
  x: number
  y: number
  width: number
}

interface BuildTemplateOptions {
  editorImgPath?: string
}

export interface ExportedTemplate {
  example_id: string
  title: string
  category: ExampleCategoryId
  primary_mode: ExamplePrimaryMode
  micro_copy: string
  tags: string[]
  preview_img: string
  editor_img: string
  bubble_count: 1 | 2
  bubble_style_ids: BubbleStyleId[]
  preset: TextPresetId
  text_1: string
  text_2?: string
  intended_use: ExampleIntent
  src: 'examples'
  bubble: {
    enabled: boolean
    styleGroup: BubbleStyle | BubbleStyle[]
    styleId: BubbleStyleId | BubbleStyleId[]
    transparent: boolean
    top: boolean
    bottom: boolean
    style_ids: BubbleStyleId[]
  }
  captions: ExampleCaption[]
}

const SORTED_STYLE_IDS = [...BUBBLE_STYLE_IDS].sort((a, b) => b.length - a.length)
const SIZE_LEVELS: Array<{ level: 's' | 'm' | 'l'; value: number }> = [
  { level: 's', value: 20 },
  { level: 'm', value: 24 },
  { level: 'l', value: 32 },
]
const PRESET_IDS = Object.keys(TEXT_PRESETS) as TextPresetId[]

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

function round(value: number, digits = 4): number {
  const base = 10 ** digits
  return Math.round(value * base) / base
}

function normalizePath(url: string): string | null {
  const raw = url.trim()
  if (!raw) return null
  if (raw.startsWith('data:') || raw.startsWith('blob:')) return null
  if (raw.startsWith('/')) return raw

  try {
    const parsed = new URL(raw)
    return parsed.pathname || null
  } catch {
    return null
  }
}

function normalizeEditorImagePath(path: string): string | null {
  const normalized = normalizePath(path)
  if (!normalized) return null
  if (!normalized.startsWith('/')) return null
  return normalized
}

function getBackgroundPath(canvas: fabric.Canvas, overridePath?: string): string {
  if (overridePath) {
    const normalizedOverride = normalizeEditorImagePath(overridePath)
    if (!normalizedOverride) {
      throw new Error('Invalid editor_img path. Use a clean path like /examples/editor/xxx.webp.')
    }
    return normalizedOverride
  }

  const bg = canvas.backgroundImage
  if (!bg || !(bg instanceof fabric.Image)) {
    throw new Error('No background image found on canvas.')
  }

  const typedBg = bg as BackgroundImage
  const fromMeta = typedBg.smSourcePath
  if (fromMeta && fromMeta.startsWith('/')) return fromMeta

  const src = ((bg.getElement() as HTMLImageElement | undefined)?.src || '').trim()
  const normalized = normalizePath(src)
  if (normalized) return normalized

  throw new Error('Background image is a local upload (data/blob). Provide editor_img like /examples/editor/xxx.webp.')
}

function getFilenameStem(path: string): string {
  const file = path.split('/').pop() || ''
  return file.toLowerCase().replace(/\.[a-z0-9]+$/i, '')
}

function styleGroupFromStyleId(styleId: BubbleStyleId): BubbleStyle {
  if (styleId.startsWith('rectangle_')) return 'rectangle'
  if (styleId.startsWith('bruh_')) return 'bruh'
  return 'rounded'
}

function styleIdFromBubbleSrc(src: string): BubbleStyleId | null {
  const normalized = src.toLowerCase()
  for (const styleId of SORTED_STYLE_IDS) {
    if (normalized.includes(styleId)) {
      return styleId
    }
  }

  const stem = getFilenameStem(normalized)
  const bigSvgMatch = stem.match(/^(rounded|rectangle)-big-(left|center|right)$/)
  if (bigSvgMatch) {
    const style = bigSvgMatch[1]
    const tail = bigSvgMatch[2]
    const candidate = `${style === 'rounded' ? 'big' : 'rectangle_big'}_tail_${tail}`
    return isBubbleStyleId(candidate) ? candidate : null
  }

  const svgMatch = stem.match(/^(rounded|rectangle|bruh)-(left|center|right)$/)
  if (svgMatch) {
    const style = svgMatch[1]
    const tail = svgMatch[2]
    let candidate = `tail_${tail}`
    if (style === 'rectangle') candidate = `rectangle_tail_${tail}`
    if (style === 'bruh') candidate = `bruh_tail_${tail}`
    return isBubbleStyleId(candidate) ? candidate : null
  }

  return null
}

function collectBubbleSnapshots(canvas: fabric.Canvas): BubbleSnapshot[] {
  const bubbles = getBubblesFromCanvas(canvas)
  const snapshots: BubbleSnapshot[] = []

  for (const bubble of bubbles) {
    const src = ((bubble.getElement() as HTMLImageElement | undefined)?.src || '').trim()
    const styleId = styleIdFromBubbleSrc(src)
    if (!styleId) {
      throw new Error(`Unsupported bubble asset source: ${src || '(empty src)'}`)
    }

    const typed = bubble as BubbleImage
    const position: 'top' | 'bottom' = typed.smPosition ?? (bubble.flipY ? 'bottom' : 'top')
    const transparent = (bubble.opacity ?? 1) < 1
    snapshots.push({
      styleId,
      styleGroup: styleGroupFromStyleId(styleId),
      transparent,
      position,
      left: bubble.left || 0,
    })
  }

  return snapshots
    .sort((a, b) => {
      const aRank = a.position === 'top' ? 0 : 1
      const bRank = b.position === 'top' ? 0 : 1
      if (aRank !== bRank) return aRank - bRank
      return a.left - b.left
    })
    .slice(0, 2)
}

function collectTextboxes(canvas: fabric.Canvas): SlotTextbox[] {
  const result: SlotTextbox[] = []

  const walk = (obj: fabric.Object): void => {
    if (obj.type === 'textbox' && obj instanceof fabric.Textbox) {
      result.push(obj as SlotTextbox)
      return
    }
    if (obj.type === 'group' && obj instanceof fabric.Group) {
      obj.getObjects().forEach((child) => walk(child))
    }
  }

  canvas.getObjects().forEach((obj) => walk(obj))
  return result
}

function normalizeFontToken(fontFamily: string | undefined): string {
  return (fontFamily || '')
    .toLowerCase()
    .replace(/["']/g, '')
    .split(',')[0]
    .trim()
}

function normalizeColor(value: string | undefined): string {
  return (value || '').trim().toLowerCase()
}

function inferPreset(textbox: SlotTextbox): TextPresetId {
  const explicit = textbox.smPresetId
  if (explicit && PRESET_IDS.includes(explicit as TextPresetId)) {
    return explicit as TextPresetId
  }

  const actualFont = normalizeFontToken(textbox.fontFamily)
  const actualAlign = textbox.textAlign || 'left'
  const actualFill = normalizeColor(typeof textbox.fill === 'string' ? textbox.fill : '')
  const actualStrokeW = Number(textbox.strokeWidth || 0)
  const actualBg = normalizeColor(typeof textbox.backgroundColor === 'string' ? textbox.backgroundColor : '')

  let bestPreset: TextPresetId = 'memeClassic'
  let bestScore = Number.NEGATIVE_INFINITY

  for (const presetId of PRESET_IDS) {
    const preset = TEXT_PRESETS[presetId]
    const presetFont = normalizeFontToken(preset.style.fontFamily)
    const presetAlign = preset.style.textAlign || 'left'
    const presetFill = normalizeColor(preset.style.color)
    const presetStrokeW = Number(preset.style.strokeWidth || 0)
    const presetBg = normalizeColor(preset.style.background || '')

    let score = 0
    if (actualFont && presetFont && actualFont.includes(presetFont)) score += 4
    if (actualAlign === presetAlign) score += 1
    if (actualFill && actualFill === presetFill) score += 1
    if (Math.abs(actualStrokeW - presetStrokeW) <= 0.5) score += 1

    const actualHasBg = !!actualBg && actualBg !== 'rgba(0,0,0,0.001)'
    const presetHasBg = !!presetBg
    if (actualHasBg === presetHasBg) score += 1

    if (score > bestScore) {
      bestScore = score
      bestPreset = presetId
    }
  }

  return bestPreset
}

function inferSizeLevel(textbox: SlotTextbox): 's' | 'm' | 'l' {
  const explicit = textbox.smSizeLevel?.toLowerCase()
  if (explicit === 's' || explicit === 'm' || explicit === 'l') return explicit

  const size = Number(textbox.fontSize || 24)
  let best: 's' | 'm' | 'l' = 'm'
  let delta = Number.POSITIVE_INFINITY
  for (const item of SIZE_LEVELS) {
    const next = Math.abs(item.value - size)
    if (next < delta) {
      delta = next
      best = item.level
    }
  }
  return best
}

function inferSlot(
  textbox: SlotTextbox,
  index: number,
  total: number
): 'single' | 'top' | 'bottom' {
  if (textbox.smTextSlot === 'single' || textbox.smTextSlot === 'top' || textbox.smTextSlot === 'bottom') {
    return textbox.smTextSlot
  }

  if (total <= 1) return 'single'
  return index === 0 ? 'top' : 'bottom'
}

function collectCaptionSnapshots(canvas: fabric.Canvas): CaptionSnapshot[] {
  const bounds = getBackgroundBounds(canvas)
  if (!bounds) return []

  const textboxes = collectTextboxes(canvas)
    .map((textbox) => {
      const rect = textbox.getBoundingRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      return { textbox, rect, centerX, centerY }
    })
    .sort((a, b) => a.centerY - b.centerY)
    .slice(0, 2)

  return textboxes.map((item, index, arr) => {
    const x = round(clamp((item.centerX - bounds.left) / bounds.width, 0, 1))
    const y = round(clamp((item.centerY - bounds.top) / bounds.height, 0, 1))
    const width = round(clamp(item.rect.width / bounds.width, 0.1, 1))
    return {
      slot: inferSlot(item.textbox, index, arr.length),
      text: item.textbox.text || '',
      preset: inferPreset(item.textbox),
      sizeLevel: inferSizeLevel(item.textbox),
      x,
      y,
      width,
    }
  })
}

function prettyTitleFromId(exampleId: string): string {
  const text = exampleId.replace(/[_-]+/g, ' ')
  if (!text) return 'Untitled Example'
  return text.replace(/\b\w/g, (m) => m.toUpperCase())
}

function sanitizeText(value: string): string {
  return value.replace(/\s+/g, ' ').trim()
}

export function sanitizeExampleId(value: string | null | undefined): string {
  if (!value) return ''
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
}

export function buildTemplateFromCanvas(
  canvas: fabric.Canvas,
  exampleId: string,
  options: BuildTemplateOptions = {}
): ExportedTemplate {
  const sanitizedId = sanitizeExampleId(exampleId)
  if (!sanitizedId) {
    throw new Error('Invalid example_id. Use lowercase letters, numbers, and underscore.')
  }

  const editorImg = getBackgroundPath(canvas, options.editorImgPath)
  const bubbles = collectBubbleSnapshots(canvas)
  const captionsRaw = collectCaptionSnapshots(canvas)

  const captions: ExampleCaption[] =
    captionsRaw.length > 0
      ? captionsRaw
      : [
          {
            slot: 'single',
            text: '',
            preset: 'memeClassic',
            sizeLevel: 'm',
            x: 0.5,
            y: 0.88,
            width: 0.7,
          },
        ]

  const styleIds = bubbles.map((bubble) => bubble.styleId)
  const styleGroups = bubbles.map((bubble) => bubble.styleGroup)
  const bubbleEnabled = bubbles.length > 0

  const defaultStyleId: BubbleStyleId = styleIds[0] || 'tail_left'
  const defaultStyleGroup: BubbleStyle = styleGroups[0] || styleGroupFromStyleId(defaultStyleId)
  const bubbleStyleIds = styleIds.length > 0 ? styleIds : [defaultStyleId]

  const sortedCaptions = [...captions].sort((a, b) => {
    const rank: Record<string, number> = { top: 0, single: 0, bottom: 1 }
    return (rank[a.slot] ?? 0) - (rank[b.slot] ?? 0)
  })

  const primaryText = sanitizeText(sortedCaptions[0]?.text || '')
  const secondaryText = sortedCaptions[1] ? sanitizeText(sortedCaptions[1].text || '') : undefined
  const primaryPreset = sortedCaptions[0]?.preset || 'memeClassic'

  const dialogueLike = sortedCaptions.length > 1 || bubbles.length > 1
  const category: ExampleCategoryId = dialogueLike ? 'dialogue-meme' : 'discord-reaction'
  const primaryMode: ExamplePrimaryMode = dialogueLike ? 'dialogue' : 'reaction'
  const intendedUse: ExampleIntent = dialogueLike ? 'dialogue' : 'discord-sticker'

  return {
    example_id: sanitizedId,
    title: prettyTitleFromId(sanitizedId),
    category,
    primary_mode: primaryMode,
    micro_copy: 'TODO: add micro copy',
    tags: ['Template'],
    preview_img: `/examples/preview/${sanitizedId}_preview.png`,
    editor_img: editorImg,
    bubble_count: bubbles.length > 1 ? 2 : 1,
    bubble_style_ids: bubbleStyleIds,
    preset: primaryPreset,
    text_1: primaryText,
    ...(secondaryText ? { text_2: secondaryText } : {}),
    intended_use: intendedUse,
    src: 'examples',
    bubble: {
      enabled: bubbleEnabled,
      styleGroup: styleGroups.length <= 1 ? defaultStyleGroup : styleGroups,
      styleId: styleIds.length <= 1 ? defaultStyleId : styleIds,
      transparent: bubbles[0]?.transparent ?? false,
      top: bubbles.some((bubble) => bubble.position === 'top'),
      bottom: bubbles.some((bubble) => bubble.position === 'bottom'),
      style_ids: bubbleStyleIds,
    },
    captions,
  }
}

export function stringifyTemplate(template: ExportedTemplate): string {
  return JSON.stringify(template, null, 2)
}

export async function copyTextToClipboard(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', 'true')
  textarea.style.position = 'absolute'
  textarea.style.left = '-9999px'
  document.body.appendChild(textarea)
  textarea.select()
  const ok = document.execCommand('copy')
  document.body.removeChild(textarea)
  if (!ok) {
    throw new Error('Failed to copy text to clipboard.')
  }
}

function downloadDataUrl(dataUrl: string, filename: string): void {
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export async function downloadTemplatePreview(canvas: fabric.Canvas, exampleId: string): Promise<string> {
  const normalizedId = sanitizeExampleId(exampleId)
  if (!normalizedId) {
    throw new Error('Invalid example_id for preview export.')
  }

  const result = await exportPNG(canvas, {
    format: 'png',
    multiplier: 2,
    maxWidth: MAX_EXPORT_PX,
    maxHeight: MAX_EXPORT_PX,
    quality: 0.9,
  })
  const filename = `${normalizedId}_preview.png`
  downloadDataUrl(result.dataUrl, filename)
  return filename
}
