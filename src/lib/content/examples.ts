import rawExamples from './examples.json'

export type BubbleStyle = 'rounded' | 'rectangle' | 'bruh'
export type BubbleTail = 'left' | 'center' | 'right'
export type BubbleTailSize = 'regular' | 'big'
export type TextPresetId =
  | 'memeClassic'
  | 'cleanDialogue'
  | 'animeSubtitle'
  | 'funnyCartoon'
  | 'boldEmphasis'

export type ExampleCategoryId =
  | 'discord-reaction'
  | 'dialogue-meme'
  | 'overlay-sticker'

export type ExamplePrimaryMode = 'reaction' | 'dialogue' | 'overlay'

export type ExampleIntent = 'discord-sticker' | 'dialogue' | 'overlay'

export const BUBBLE_STYLE_IDS = [
  'tail_left',
  'tail_center',
  'tail_right',
  'big_tail_left',
  'big_tail_center',
  'big_tail_right',
  'rectangle_tail_left',
  'rectangle_tail_center',
  'rectangle_tail_right',
  'rectangle_big_tail_left',
  'rectangle_big_tail_center',
  'rectangle_big_tail_right',
  'bruh_tail_left',
  'bruh_tail_center',
  'bruh_tail_right',
] as const

export type BubbleStyleId = (typeof BUBBLE_STYLE_IDS)[number]

export type ExampleCaptionSlot = 'top' | 'bottom' | 'single'
export type ExampleCaptionSizeLevel = 's' | 'm' | 'l'

export interface ExampleCaption {
  slot: ExampleCaptionSlot
  text: string
  preset: TextPresetId
  sizeLevel: ExampleCaptionSizeLevel
  x?: number
  y?: number
  width?: number
}

export interface ExampleBubbleConfig {
  enabled: boolean
  transparent: boolean
  top: boolean
  bottom: boolean
  styleGroup?: BubbleStyle | BubbleStyle[]
  styleId?: BubbleStyleId | BubbleStyleId[]
  style_ids?: BubbleStyleId[]
}

export interface ExampleCategoryOption {
  id: 'all' | ExampleCategoryId
  label: string
}

export interface ExampleTemplate {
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
  bubble: ExampleBubbleConfig
  captions: ExampleCaption[]
  provenance: {
    source: 'SpeechMeme legacy asset reviewed by site owner'
    publicationStatus: 'owner-approved'
    rightsReviewBasis: 'owner-attested'
    licenseEvidence: 'retained by site owner'
    evidence: string
    reviewedAt: string
  }
}

type RawExampleTemplate = Omit<ExampleTemplate, 'provenance'>

const examplesData: ExampleTemplate[] = (rawExamples as RawExampleTemplate[]).map((example) => ({
  ...example,
  provenance: {
    source: 'SpeechMeme legacy asset reviewed by site owner',
    publicationStatus: 'owner-approved',
    rightsReviewBasis: 'owner-attested',
    licenseEvidence: 'retained by site owner',
    evidence: `docs/asset-provenance.md#example-${example.example_id}`,
    reviewedAt: '2026-08-01',
  },
}))

export const exampleCategoryOptions: ExampleCategoryOption[] = [
  { id: 'all', label: 'All' },
  { id: 'discord-reaction', label: 'Discord Reactions' },
  { id: 'dialogue-meme', label: 'Dialogue Memes' },
  { id: 'overlay-sticker', label: 'Overlay & Stickers' },
]

export const exampleTemplates: ExampleTemplate[] = examplesData

export function getExampleTemplate(exampleId: string): ExampleTemplate | undefined {
  return exampleTemplates.find((example) => example.example_id === exampleId)
}

export function buildExampleRemixHref(exampleId: string): string {
  const params = new URLSearchParams()
  params.set('src', 'examples')
  params.set('example_id', exampleId)
  return `/?${params.toString()}`
}

export function getExampleTrackingParams(exampleId?: string | null): Record<string, string> | undefined {
  if (!exampleId) return undefined

  const example = getExampleTemplate(exampleId)
  if (!example) return undefined

  return {
    example_id: example.example_id,
    example_category: example.category,
    example_intended_use: example.intended_use,
    example_src: example.src,
  }
}

export function parseBubbleStyleId(bubbleStyleId: BubbleStyleId): {
  style: BubbleStyle
  tail: BubbleTail
  tailSize: BubbleTailSize
} {
  if (bubbleStyleId.startsWith('rectangle_big_')) {
    const tail = bubbleStyleId.replace('rectangle_big_tail_', '') as BubbleTail
    return { style: 'rectangle', tail, tailSize: 'big' }
  }

  if (bubbleStyleId.startsWith('rectangle_')) {
    const tail = bubbleStyleId.replace('rectangle_tail_', '') as BubbleTail
    return { style: 'rectangle', tail, tailSize: 'regular' }
  }

  if (bubbleStyleId.startsWith('big_')) {
    const tail = bubbleStyleId.replace('big_tail_', '') as BubbleTail
    return { style: 'rounded', tail, tailSize: 'big' }
  }

  if (bubbleStyleId.startsWith('bruh_')) {
    const tail = bubbleStyleId.replace('bruh_tail_', '') as BubbleTail
    return { style: 'bruh', tail, tailSize: 'regular' }
  }

  const tail = bubbleStyleId.replace('tail_', '') as BubbleTail
  return { style: 'rounded', tail, tailSize: 'regular' }
}

export function isBubbleStyleId(value: string): value is BubbleStyleId {
  return (BUBBLE_STYLE_IDS as readonly string[]).includes(value)
}

function asStyleIdArray(value: BubbleStyleId | BubbleStyleId[] | undefined): BubbleStyleId[] {
  if (!value) return []
  const arr = Array.isArray(value) ? value : [value]
  return arr.filter((item): item is BubbleStyleId => isBubbleStyleId(item))
}

export function normalizeExampleBubbleStyleIds(bubble: ExampleBubbleConfig): BubbleStyleId[] {
  const direct = (bubble.style_ids || []).filter((item): item is BubbleStyleId => isBubbleStyleId(item))
  if (direct.length > 0) return direct

  const fromStyleId = asStyleIdArray(bubble.styleId)
  if (fromStyleId.length > 0) return fromStyleId

  return []
}
