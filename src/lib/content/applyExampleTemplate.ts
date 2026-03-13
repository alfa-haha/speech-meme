import * as fabric from 'fabric'
import { clearCanvas } from '@/lib/fabric/canvas'
import { addBubble } from '@/lib/fabric/bubble'
import { setBackgroundImage } from '@/lib/fabric/image'
import { createTextboxFromPreset } from '@/lib/presets'
import { clampTextboxToBackground, ensureTextboxWidth, getBackgroundBounds, shrinkToFitBackground } from '@/lib/fabric/textBounds'
import { normalizeExampleBubbleStyleIds, parseBubbleStyleId, type ExampleCaption, type ExampleTemplate } from './examples'

type SlotTextbox = fabric.Textbox & {
  smTextSlot?: 'single' | 'top' | 'bottom'
  smSizeLevel?: 'S' | 'M' | 'L'
  smPresetId?: string
}

const FONT_SIZE_BY_LEVEL = {
  s: 20,
  m: 24,
  l: 32,
} as const

function placeTextboxAtRatio(
  canvas: fabric.Canvas,
  textbox: fabric.Textbox,
  xRatio: number,
  yRatio: number,
  margin = 12
): void {
  const bounds = getBackgroundBounds(canvas)
  if (!bounds) return

  ensureTextboxWidth(canvas, textbox)

  const width = textbox.getScaledWidth()
  const height = textbox.getScaledHeight()
  const centerX = bounds.left + bounds.width * xRatio
  const centerY = bounds.top + bounds.height * yRatio

  let left = Math.round(centerX - width / 2)
  let top = Math.round(centerY - height / 2)

  left = Math.min(Math.max(bounds.left + margin, left), bounds.right - width - margin)
  top = Math.min(Math.max(bounds.top + margin, top), bounds.bottom - height - margin)

  textbox.set({ left, top })
  clampTextboxToBackground(canvas, textbox, margin)
  shrinkToFitBackground(canvas, textbox)
  textbox.setCoords()
}

function normalizeCaptionPosition(caption: ExampleCaption): { x: number; y: number } {
  if (typeof caption.x === 'number' && typeof caption.y === 'number') {
    return { x: caption.x, y: caption.y }
  }

  if (caption.slot === 'bottom') {
    return { x: 0.5, y: 0.88 }
  }

  return { x: 0.5, y: 0.12 }
}

function normalizeCaptionWidth(canvas: fabric.Canvas, caption: ExampleCaption): number | undefined {
  if (typeof caption.width !== 'number') return undefined
  const bounds = getBackgroundBounds(canvas)
  if (!bounds) return undefined

  const widthRatio = Math.min(Math.max(caption.width, 0.1), 1)
  return Math.round(bounds.width * widthRatio)
}

export async function applyExampleTemplate(canvas: fabric.Canvas, template: ExampleTemplate): Promise<void> {
  clearCanvas(canvas)

  await setBackgroundImage(canvas, template.editor_img, {
    maxWidth: canvas.width ?? undefined,
    maxHeight: canvas.height ?? undefined,
    scaleMode: 'contain',
    selectable: false,
    evented: false,
    fitMarginPx: 0,
  })

  if (template.bubble.enabled) {
    const positions: Array<'top' | 'bottom'> = [
      ...(template.bubble.top ? ['top' as const] : []),
      ...(template.bubble.bottom ? ['bottom' as const] : []),
    ]

    const bubbleStyleIds = normalizeExampleBubbleStyleIds(template.bubble)
    for (const [index, bubbleStyleId] of bubbleStyleIds.entries()) {
      const bubble = parseBubbleStyleId(bubbleStyleId)
      await addBubble(canvas, bubble.style, bubble.tail, {
        transparent: template.bubble.transparent,
        tailSize: bubble.tailSize,
        position: positions[index] ?? 'top',
      })
    }
  }

  for (const caption of template.captions) {
    const textbox = createTextboxFromPreset(canvas, caption.preset, {
      overrideText: caption.text,
      fontSize: FONT_SIZE_BY_LEVEL[caption.sizeLevel],
    }) as SlotTextbox

    textbox.smTextSlot = caption.slot
    textbox.smSizeLevel = caption.sizeLevel.toUpperCase() as 'S' | 'M' | 'L'
    textbox.smPresetId = caption.preset

    const widthPx = normalizeCaptionWidth(canvas, caption)
    if (typeof widthPx === 'number') {
      textbox.set('width', widthPx)
      ensureTextboxWidth(canvas, textbox)
    }

    const position = normalizeCaptionPosition(caption)
    placeTextboxAtRatio(canvas, textbox, position.x, position.y)
    textbox.exitEditing()
  }

  canvas.discardActiveObject()
  canvas.requestRenderAll()
}
