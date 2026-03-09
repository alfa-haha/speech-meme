import rawExamples from './examples.json'
import type { TextPresetId } from '@/lib/presets'

export type ExampleCategoryId =
  | 'discord-reactions'
  | 'dialogue-memes'
  | 'overlay-stickers'

export type ExampleIntent =
  | 'discord-sticker'
  | 'dialogue-meme'
  | 'team-chat'
  | 'overlay-sticker'

export type ExampleTag =
  | 'Animal'
  | 'Hype'
  | 'Quick Reply'
  | 'Relatable'
  | 'Sarcasm'
  | 'Team Chat'
  | 'Universal'

export type BubbleStyleId =
  | 'tail_left'
  | 'tail_center'
  | 'tail_right'
  | 'big_tail_left'
  | 'big_tail_center'
  | 'big_tail_right'
  | 'rectangle_tail_left'
  | 'rectangle_tail_center'
  | 'rectangle_tail_right'
  | 'rectangle_big_tail_left'
  | 'rectangle_big_tail_center'
  | 'rectangle_big_tail_right'
  | 'bruh_tail_left'
  | 'bruh_tail_center'
  | 'bruh_tail_right'

export interface ExampleBubble {
  bubble_style_id: BubbleStyleId
  position: 'top' | 'bottom'
  text: string
}

export interface ExampleCategoryOption {
  id: 'all' | ExampleCategoryId
  label: string
}

export interface ExampleTemplate {
  example_id: string
  title: string
  primary_category: ExampleCategoryId
  tag: ExampleTag
  micro_copy: string
  intended_use: ExampleIntent
  preview_img: string
  editor_img: string
  preset: TextPresetId
  bubble_count: 1 | 2
  bubbles: [ExampleBubble] | [ExampleBubble, ExampleBubble]
}

const examplesData = rawExamples as ExampleTemplate[]

export const exampleCategoryOptions: ExampleCategoryOption[] = [
  { id: 'all', label: 'All' },
  { id: 'discord-reactions', label: 'Discord Reactions' },
  { id: 'dialogue-memes', label: 'Dialogue Memes' },
  { id: 'overlay-stickers', label: 'Overlay & Stickers' },
]

export const exampleTemplates: ExampleTemplate[] = examplesData

export function buildExampleRemixHref(exampleId: string): string {
  const params = new URLSearchParams()
  params.set('src', 'examples')
  params.set('example_id', exampleId)
  return `/editor?${params.toString()}`
}
