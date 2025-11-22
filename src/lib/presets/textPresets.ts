import * as fabric from 'fabric'
// import { autoGroupNearbyObjects } from '@/lib/fabric/bind'
import { attachTextboxConstraints, placeTextboxBottomQuarter, ensureTextboxWidth } from '@/lib/fabric/textBounds'
import { attachTextboxControls, attachTextboxClickToEdit } from '@/lib/fabric/textControls'

export type TextPresetId =
  | 'memeClassic'    // Preset A — Classic Meme
  | 'cleanDialogue'  // Preset B — Clean Dialogue
  | 'animeSubtitle'  // Preset C — Anime Subtitle
  | 'funnyCartoon'   // Preset D — Funny Cartoon
  | 'boldEmphasis'   // Preset E — Bold Emphasis

export interface TextPresetStyle {
  fontFamily: string
  fontWeight?: number | string
  color?: string
  strokeWidth?: number
  strokeColor?: string
  letterSpacing?: number // px
  lineHeight?: number
  textAlign?: 'left' | 'center' | 'right'
  background?: string | null
  padding?: number | { x: number; y: number }
  borderRadius?: number // metadata only (Fabric Textbox has no radius)
  shadow?: { color: string; blur: number; offsetX: number; offsetY: number } | null
  uppercase?: boolean // metadata to hint uppercase rendering
}

export interface TextPreset {
  id: TextPresetId
  label: string
  description: string
  defaultText: string // Default template text (English)
  style: TextPresetStyle
}

export const TEXT_PRESETS: Record<TextPresetId, TextPreset> = {
  // Preset A — Classic Meme
  memeClassic: {
    id: 'memeClassic',
    label: 'Preset A — Classic Meme',
    description: 'All-caps white with thick black outline, centered. Ubiquitous meme style.',
    defaultText: 'your text here!',
    style: {
      fontFamily: 'Anton, Arial, sans-serif',
      fontWeight: 700,
      color: '#FFFFFF',
      strokeWidth: 4,
      strokeColor: '#000000',
      letterSpacing: 1.0,
      lineHeight: 1.15,
      textAlign: 'center',
      background: null,
      shadow: { color: 'rgba(0,0,0,0.5)', blur: 0, offsetX: 0, offsetY: 2 },
      uppercase: true
    }
  },

  // Preset B — Clean Dialogue
  cleanDialogue: {
    id: 'cleanDialogue',
    label: 'Preset B — Clean Dialogue',
    description: 'Minimal calm dialogue. Left-aligned, soft shadow, no outline.',
    defaultText: 'your text here!',
    style: {
      fontFamily: 'Inter, system-ui, sans-serif',
      fontWeight: 500,
      color: '#FFFFFF',
      strokeWidth: 0,
      textAlign: 'left',
      lineHeight: 1.25,
      letterSpacing: 0.2,
      background: null,
      shadow: { color: 'rgba(0,0,0,0.85)', blur: 6, offsetX: 0, offsetY: 3 },
      uppercase: false
    }
  },

  // Preset C — Anime Subtitle
  animeSubtitle: {
    id: 'animeSubtitle',
    label: 'Preset C — Anime Subtitle',
    description: 'Anime-style subtitle. White with thin black outline and slight shadow.',
    defaultText: 'your text here!',
    style: {
      fontFamily: '"Comic Neue", sans-serif',
      fontWeight: 600,
      color: '#FFFFFF',
      strokeWidth: 3,
      strokeColor: '#000000',
      textAlign: 'center',
      letterSpacing: 0.3,
      lineHeight: 1.22,
      background: null,
      shadow: { color: 'rgba(0,0,0,0.4)', blur: 2, offsetX: 0, offsetY: 1 },
      uppercase: false
    }
  },

  // Preset D — Funny Cartoon
  funnyCartoon: {
    id: 'funnyCartoon',
    label: 'Preset D — Funny Cartoon',
    description: 'Playful and cute. Light outline + soft shadow, great for short phrases.',
    defaultText: 'your text here!',
    style: {
      fontFamily: '"Smiley Sans", Nunito, sans-serif',
      fontWeight: 700,
      color: '#FFFF00',
      strokeWidth: 2,
      strokeColor: '#000000',
      textAlign: 'center',
      letterSpacing: 0.4,
      lineHeight: 1.20,
      background: null,
      shadow: { color: 'rgba(0,0,0,0.3)', blur: 2, offsetX: 0, offsetY: 1 },
      uppercase: false
    }
  },

  // Preset E — Bold Emphasis
  boldEmphasis: {
    id: 'boldEmphasis',
    label: 'Preset E — Bold Emphasis',
    description: 'Yellow highlight with strong black outline. Perfect for shouting/emphasis.',
    defaultText: 'your text here!',
    style: {
      fontFamily: '"Archivo Black", Anton, sans-serif',
      fontWeight: 700,
      color: '#FFFFFF',
      strokeWidth: 0,
      strokeColor: '#000000',
      letterSpacing: 1.0,
      lineHeight: 1.15,
      textAlign: 'center',
      background: 'rgba(0,0,0,0.45)',
      padding: { x: 10, y: 6 },
      shadow: { color: 'rgba(0,0,0,0.6)', blur: 1, offsetX: 0, offsetY: 1 },
      uppercase: false
    }
  }
}

/**
 * Convert pixel letterSpacing to Fabric charSpacing (1/1000 em)
 */
function toCharSpacing(letterSpacingPx: number | undefined, fontSizePx: number | undefined): number | undefined {
  if (!letterSpacingPx || !fontSizePx) return undefined
  return Math.round((letterSpacingPx / fontSizePx) * 1000)
}

/**
 * Apply a text preset's style to an existing Fabric Textbox
 */
export function applyTextPresetToTextbox(textbox: fabric.Textbox, preset: TextPreset): void {
  const s = preset.style

  // Basic fill/stroke
  if (s.color) textbox.set('fill', s.color)
  if (s.strokeColor) textbox.set('stroke', s.strokeColor)
  if (typeof s.strokeWidth === 'number') textbox.set('strokeWidth', s.strokeWidth)
  // Ensure stroke renders beneath fill so white fill stays visible
  textbox.set('paintFirst', 'stroke')
  textbox.set('strokeUniform', true)
  textbox.set('strokeLineJoin', 'round')
  textbox.set('strokeLineCap', 'round')

  // Font family/weight
  if (s.fontFamily) textbox.set('fontFamily', s.fontFamily)
  if (s.fontWeight) textbox.set('fontWeight', s.fontWeight)

  // Layout
  if (s.textAlign) textbox.set('textAlign', s.textAlign)
  if (typeof s.lineHeight === 'number') textbox.set('lineHeight', s.lineHeight)

  // Letter spacing -> charSpacing
  const fontSize = textbox.fontSize || 24
  const charSpacing = toCharSpacing(s.letterSpacing, fontSize)
  if (typeof charSpacing === 'number') textbox.set('charSpacing', charSpacing)

  // Background & padding (Fabric uses a single padding number)
  if (s.background) textbox.set('backgroundColor', s.background)
  if (typeof s.padding === 'number') {
    textbox.set('padding', s.padding)
  } else if (s.padding && typeof s.padding === 'object') {
    const p = Math.max(s.padding.x, s.padding.y)
    textbox.set('padding', p)
  }
  // Ensure minimum interactive padding for easier hit area
  const currentPadding = (textbox.padding as number) || 0
  if (currentPadding < 8) textbox.set('padding', 8)

  // If no visible background, add nearly-transparent background for hit-testing
  if (!s.background) {
    textbox.set('backgroundColor', 'rgba(0,0,0,0.001)')
  }

  // Shadow
  if (s.shadow) {
    textbox.set('shadow', new fabric.Shadow({
      color: s.shadow.color,
      blur: s.shadow.blur,
      offsetX: s.shadow.offsetX,
      offsetY: s.shadow.offsetY
    }))
  } else {
    textbox.set('shadow', undefined)
  }

  // Re-assert fill last in case any style mutation changed drawing order
  if (s.color) textbox.set('fill', s.color)

  // Apply uppercase style for presets that demand it (e.g., Classic Meme)
  if (s.uppercase && typeof textbox.text === 'string') {
    textbox.set('text', (textbox.text || '').toUpperCase())
  }

  textbox.canvas?.renderAll()
}

export interface CreateTextboxFromPresetOptions {
  left?: number
  top?: number
  width?: number
  fontSize?: number
  overrideText?: string
}

/**
 * Create and add a new textbox using a preset.
 * Returns the created textbox (already added and selected).
 */
export function createTextboxFromPreset(
  canvas: fabric.Canvas,
  presetId: TextPresetId,
  options: CreateTextboxFromPresetOptions = {}
): fabric.Textbox {
  const preset = TEXT_PRESETS[presetId]
  const {
    left = 140,
    top = 140,
    width = 260,
    fontSize = 24,
    overrideText,
  } = options

  // Initialize with defaults consistent with existing addTextbox
  const textbox = new fabric.Textbox(overrideText ?? preset.defaultText, {
    left,
    top,
    width,
    fontSize,
    lineHeight: preset.style.lineHeight ?? 1.2,
    fill: preset.style.color ?? '#000000',
    textAlign: preset.style.textAlign ?? 'left',
    editable: true,
    selectable: true,
    evented: true,
    cornerStyle: 'circle',
    cornerSize: 8,
    cornerColor: '#6C63FF',
    cornerStrokeColor: '#ffffff',
    borderColor: '#6C63FF',
    transparentCorners: false,
    borderOpacityWhenMoving: 0.8,
    originX: 'left',
    originY: 'top',
    hoverCursor: 'move'
  })

  // Default rendering preferences to keep fill dominant inside glyphs
  textbox.set('paintFirst', 'stroke')
  textbox.set('strokeUniform', true)
  textbox.set('strokeLineJoin', 'round')
  textbox.set('strokeLineCap', 'round')

  applyTextPresetToTextbox(textbox, preset)

  // Add to canvas and select
  canvas.add(textbox)
  // Bring textbox to the very front to ensure it stays above bubbles
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (canvas as any).bringObjectToFront?.(textbox)
  } catch { /* ignore */ }
  canvas.setActiveObject(textbox)
  canvas.renderAll()

  // Ensure width matches background and place near bottom 25% centered
  ensureTextboxWidth(canvas, textbox)
  placeTextboxBottomQuarter(canvas, textbox)

  // Attach movement and resize constraints to keep within image
  attachTextboxConstraints(canvas, textbox)
  attachTextboxControls(canvas, textbox)
  attachTextboxClickToEdit(textbox)

  // Keep newly created textbox selected; defer any auto-grouping to move/modify events
  canvas.setActiveObject(textbox)
  canvas.requestRenderAll()

  return textbox
}
