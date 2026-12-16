import type { ExampleTemplate } from '@/lib/content/examples'
import type { BubbleFontId, BubbleStyleId, PagePresetConfig } from '@/lib/studio/types'

export const PAGE_PRESETS: Record<string, PagePresetConfig> = {
  home: {
    slug: 'home',
    defaultMode: 'free-bubbles',
    defaultBgImage: '/examples/editor/discord_surprised_cat_bg.webp',
    initialBubbles: [
      {
        style: 'classic',
        text: 'WAIT... WHAT?!',
        x: 56,
        y: 23,
        width: 48,
        height: 21,
        tailTip: { x: 44, y: 47 },
        showTail: true,
        font: 'meme',
        fontSize: 30,
        bgColor: '#FFFFFF',
        textColor: '#111827',
        borderColor: '#111827',
        strokeWidth: 4,
        opacity: 1,
      },
    ],
    highlightedStyles: ['classic', 'thought', 'manga', 'shout'],
    primaryExport: 'png',
  },
  'discord-speech-bubble-maker': {
    slug: 'discord-speech-bubble-maker',
    defaultMode: 'discord-cutout',
    defaultBgImage: '/examples/editor/discord_excited_lfg_bg.webp',
    initialBubbles: [],
    initialCutout: {
      renderStyle: 'cutout',
      shape: 'rounded',
      position: 'top',
      tailAlign: 'center',
      depth: 'normal',
    },
    highlightedStyles: ['classic', 'shout', 'caption', 'chat-blue'],
    primaryExport: 'gif',
  },
  'add-speech-bubble-to-image': {
    slug: 'add-speech-bubble-to-image',
    defaultMode: 'free-bubbles',
    defaultBgImage: '/examples/editor/dialogue_quick_question_bg.webp',
    initialBubbles: [
      {
        style: 'classic',
        text: 'Quick question...',
        x: 32,
        y: 22,
        width: 42,
        height: 19,
        tailTip: { x: 35, y: 46 },
        showTail: true,
        font: 'comic',
        fontSize: 24,
        bgColor: '#FFFFFF',
        textColor: '#111827',
        borderColor: '#111827',
        strokeWidth: 4,
        opacity: 1,
      },
      {
        style: 'classic',
        text: "It's never quick.",
        x: 68,
        y: 78,
        width: 44,
        height: 19,
        tailTip: { x: 64, y: 55 },
        showTail: true,
        font: 'comic',
        fontSize: 24,
        bgColor: '#FFFFFF',
        textColor: '#111827',
        borderColor: '#111827',
        strokeWidth: 4,
        opacity: 1,
      },
    ],
    highlightedStyles: ['classic', 'chat-blue', 'thought', 'caption'],
    primaryExport: 'png',
  },
  'transparent-speech-bubble-png': {
    slug: 'transparent-speech-bubble-png',
    defaultMode: 'free-bubbles',
    defaultBgImage: null,
    initialBubbles: [
      {
        style: 'classic',
        text: 'Your text here!',
        x: 50,
        y: 42,
        width: 54,
        height: 30,
        tailTip: { x: 38, y: 74 },
        showTail: true,
        font: 'comic',
        fontSize: 32,
        bgColor: '#FFFFFF',
        textColor: '#111827',
        borderColor: '#111827',
        strokeWidth: 4,
        opacity: 1,
      },
    ],
    highlightedStyles: ['classic', 'thought', 'manga', 'whisper'],
    primaryExport: 'png',
  },
  'no-watermark-speech-bubble': {
    slug: 'no-watermark-speech-bubble',
    defaultMode: 'free-bubbles',
    defaultBgImage: '/examples/editor/discord_agreening_dog_bg.webp',
    initialBubbles: [
      {
        style: 'classic',
        text: 'NO WATERMARK!',
        x: 52,
        y: 22,
        width: 46,
        height: 20,
        tailTip: { x: 42, y: 46 },
        showTail: true,
        font: 'meme',
        fontSize: 28,
        bgColor: '#FFFFFF',
        textColor: '#111827',
        borderColor: '#111827',
        strokeWidth: 4,
        opacity: 1,
      },
    ],
    highlightedStyles: ['classic', 'shout', 'thought', 'caption'],
    primaryExport: 'png',
  },
  'speech-bubble-generator': {
    slug: 'speech-bubble-generator',
    defaultMode: 'free-bubbles',
    defaultBgImage: '/examples/editor/dialogue_proper_quick_bg.webp',
    initialBubbles: [
      {
        style: 'manga',
        text: 'LET ME EXPLAIN',
        x: 34,
        y: 23,
        width: 44,
        height: 20,
        tailTip: { x: 40, y: 48 },
        showTail: true,
        font: 'manga',
        fontSize: 26,
        bgColor: '#FFFFFF',
        textColor: '#111827',
        borderColor: '#111827',
        strokeWidth: 4,
        opacity: 1,
      },
      {
        style: 'thought',
        text: 'Please keep it short...',
        x: 68,
        y: 77,
        width: 44,
        height: 22,
        tailTip: { x: 58, y: 54 },
        showTail: true,
        font: 'comic',
        fontSize: 22,
        bgColor: '#FFFFFF',
        textColor: '#111827',
        borderColor: '#111827',
        strokeWidth: 4,
        opacity: 1,
      },
    ],
    highlightedStyles: ['classic', 'thought', 'manga', 'pixel'],
    primaryExport: 'png',
  },
}

export interface QuickStartItem {
  id: string
  label: string
  emoji: string
  preset: PagePresetConfig
}

export const QUICK_START_PRESETS: QuickStartItem[] = [
  {
    id: 'cat',
    label: 'Cat',
    emoji: '🐱',
    preset: PAGE_PRESETS.home,
  },
  {
    id: 'dog',
    label: 'Dog',
    emoji: '🐶',
    preset: {
      slug: 'quick-dog',
      defaultMode: 'free-bubbles',
      defaultBgImage: '/examples/editor/discord_agreening_dog_bg.webp',
      initialBubbles: [
        {
          style: 'classic',
          text: 'yep, sounds good!',
          x: 50,
          y: 22,
          width: 44,
          height: 20,
          tailTip: { x: 42, y: 45 },
          showTail: true,
          font: 'comic',
          fontSize: 26,
          bgColor: '#FFFFFF',
          textColor: '#111827',
          borderColor: '#111827',
          strokeWidth: 4,
          opacity: 1,
        },
      ],
      highlightedStyles: ['classic', 'thought'],
      primaryExport: 'png',
    },
  },
  {
    id: 'thought',
    label: 'Thought',
    emoji: '💭',
    preset: {
      slug: 'quick-thought',
      defaultMode: 'free-bubbles',
      defaultBgImage: '/examples/editor/dialogue_lazy_weekend_bg.webp',
      initialBubbles: [
        {
          style: 'thought',
          text: 'Should I go to the gym... or nap?',
          x: 54,
          y: 25,
          width: 50,
          height: 24,
          tailTip: { x: 42, y: 52 },
          showTail: true,
          font: 'comic',
          fontSize: 24,
          bgColor: '#FFFFFF',
          textColor: '#111827',
          borderColor: '#111827',
          strokeWidth: 4,
          opacity: 1,
        },
      ],
      highlightedStyles: ['thought', 'whisper'],
      primaryExport: 'png',
    },
  },
  {
    id: 'manga',
    label: 'Manga',
    emoji: '⚡',
    preset: {
      slug: 'quick-manga',
      defaultMode: 'free-bubbles',
      defaultBgImage: '/examples/editor/discord_excited_lfg_bg.webp',
      initialBubbles: [
        {
          style: 'shout',
          text: 'NANI?! LFG!!!',
          x: 50,
          y: 22,
          width: 48,
          height: 23,
          tailTip: { x: 48, y: 48 },
          showTail: true,
          font: 'manga',
          fontSize: 28,
          bgColor: '#FEF08A',
          textColor: '#111827',
          borderColor: '#111827',
          strokeWidth: 6,
          opacity: 1,
        },
      ],
      highlightedStyles: ['manga', 'shout'],
      primaryExport: 'png',
    },
  },
  {
    id: 'two-person',
    label: '2-Person',
    emoji: '👥',
    preset: PAGE_PRESETS['add-speech-bubble-to-image'],
  },
  {
    id: 'blank-png',
    label: 'Blank PNG',
    emoji: '⬜',
    preset: PAGE_PRESETS['transparent-speech-bubble-png'],
  },
]

function mapLegacyFont(preset: ExampleTemplate['preset']): BubbleFontId {
  if (preset === 'animeSubtitle') return 'manga'
  if (preset === 'funnyCartoon') return 'comic'
  if (preset === 'cleanDialogue') return 'clean'
  return 'meme'
}

function mapLegacyStyle(example: ExampleTemplate): BubbleStyleId {
  if (!example.bubble.enabled) return 'caption'
  const first = example.bubble_style_ids[0] ?? 'tail_left'
  if (first.startsWith('rectangle')) return 'manga'
  if (first.startsWith('bruh')) return 'shout'
  return 'classic'
}

export function exampleTemplateToPreset(example: ExampleTemplate): PagePresetConfig {
  const style = mapLegacyStyle(example)
  const font = mapLegacyFont(example.preset)
  const bubbles: PagePresetConfig['initialBubbles'] = [
    {
      style,
      text: example.text_1,
      x: 50,
      y: 22,
      width: 48,
      height: 20,
      tailTip: { x: 44, y: 46 },
      showTail: style !== 'caption',
      font,
      fontSize: 26,
      bgColor: '#FFFFFF',
      textColor: '#111827',
      borderColor: '#111827',
      strokeWidth: 4,
      opacity: 1,
    },
  ]

  if (example.bubble_count === 2 && example.text_2) {
    bubbles.push({
      style,
      text: example.text_2,
      x: 52,
      y: 78,
      width: 48,
      height: 20,
      tailTip: { x: 46, y: 54 },
      showTail: style !== 'caption',
      font,
      fontSize: 24,
      bgColor: '#FFFFFF',
      textColor: '#111827',
      borderColor: '#111827',
      strokeWidth: 4,
      opacity: 1,
    })
  }

  return {
    slug: `example-${example.example_id}`,
    defaultMode: 'free-bubbles',
    defaultBgImage: example.editor_img,
    initialBubbles: bubbles,
    highlightedStyles: ['classic', 'thought', 'manga', 'shout'],
    primaryExport: example.intended_use === 'discord-sticker' ? 'gif' : 'png',
  }
}
