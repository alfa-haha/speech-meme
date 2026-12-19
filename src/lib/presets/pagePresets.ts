import type { ExampleTemplate } from '@/lib/content/examples'
import type { BubbleFontId, BubbleStyleId, PagePresetConfig } from '@/lib/studio/types'

export const PAGE_PRESETS: Record<string, PagePresetConfig> = {
  home: {
    slug: 'home',
    defaultMode: 'discord-cutout',
    defaultMediaKind: 'empty',
    defaultBgImage: null,
    defaultBubbleStyle: 'classic',
    initialBubbles: [],
    initialCutout: {
      renderStyle: 'cutout',
      shape: 'rounded',
      position: 'top',
      tailAlign: 'left',
      depth: 'normal',
    },
    highlightedStyles: ['classic', 'thought', 'manga', 'shout'],
    primaryExport: 'gif',
  },
  'discord-speech-bubble-maker': {
    slug: 'discord-speech-bubble-maker',
    defaultMode: 'discord-cutout',
    defaultMediaKind: 'empty',
    defaultBgImage: null,
    defaultBubbleStyle: 'classic',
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
  'bottom-speech-bubble-maker': {
    slug: 'bottom-speech-bubble-maker',
    defaultMode: 'discord-cutout',
    defaultMediaKind: 'empty',
    defaultBgImage: null,
    defaultBubbleStyle: 'classic',
    initialBubbles: [],
    initialCutout: {
      renderStyle: 'cutout',
      shape: 'rounded',
      position: 'bottom',
      tailAlign: 'center',
      depth: 'normal',
    },
    highlightedStyles: ['classic', 'caption', 'shout', 'chat-blue'],
    primaryExport: 'gif',
  },
  'transparent-speech-bubble-png': {
    slug: 'transparent-speech-bubble-png',
    defaultMode: 'free-bubbles',
    defaultMediaKind: 'transparent',
    defaultBgImage: null,
    defaultBubbleStyle: 'classic',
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
  'thought-bubble-generator': {
    slug: 'thought-bubble-generator',
    defaultMode: 'free-bubbles',
    defaultMediaKind: 'empty',
    defaultBgImage: null,
    defaultBubbleStyle: 'thought',
    initialBubbles: [],
    highlightedStyles: ['thought', 'whisper', 'classic', 'caption'],
    primaryExport: 'png',
  },
  'manga-speech-bubble-generator': {
    slug: 'manga-speech-bubble-generator',
    defaultMode: 'free-bubbles',
    defaultMediaKind: 'empty',
    defaultBgImage: null,
    defaultBubbleStyle: 'manga',
    initialBubbles: [],
    highlightedStyles: ['manga', 'shout', 'thought', 'whisper'],
    primaryExport: 'png',
  },
  'text-bubble-generator': {
    slug: 'text-bubble-generator',
    defaultMode: 'free-bubbles',
    defaultMediaKind: 'empty',
    defaultBgImage: null,
    defaultBubbleStyle: 'classic',
    initialBubbles: [],
    highlightedStyles: ['classic', 'chat-blue', 'caption', 'shout'],
    primaryExport: 'png',
  },
  'speech-bubble-gif-maker': {
    slug: 'speech-bubble-gif-maker',
    defaultMode: 'free-bubbles',
    defaultMediaKind: 'empty',
    defaultBgImage: null,
    defaultBubbleStyle: 'classic',
    initialBubbles: [],
    highlightedStyles: ['classic', 'shout', 'thought', 'manga'],
    primaryExport: 'gif',
  },
  'comic-speech-bubble-maker': {
    slug: 'comic-speech-bubble-maker',
    defaultMode: 'free-bubbles',
    defaultMediaKind: 'empty',
    defaultBgImage: null,
    defaultBubbleStyle: 'shout',
    initialBubbles: [],
    highlightedStyles: ['shout', 'whisper', 'classic', 'manga'],
    primaryExport: 'png',
  },
  'chat-bubble-generator': {
    slug: 'chat-bubble-generator',
    defaultMode: 'free-bubbles',
    defaultMediaKind: 'empty',
    defaultBgImage: null,
    defaultBubbleStyle: 'chat-blue',
    initialBubbles: [],
    highlightedStyles: ['chat-blue', 'classic', 'whisper', 'caption'],
    primaryExport: 'png',
  },
  'pixel-speech-bubble-generator': {
    slug: 'pixel-speech-bubble-generator',
    defaultMode: 'free-bubbles',
    defaultMediaKind: 'empty',
    defaultBgImage: null,
    defaultBubbleStyle: 'pixel',
    initialBubbles: [],
    highlightedStyles: ['pixel', 'shout', 'classic', 'caption'],
    primaryExport: 'png',
  },
  'add-speech-bubble-to-image': {
    slug: 'add-speech-bubble-to-image',
    defaultMode: 'free-bubbles',
    defaultMediaKind: 'empty',
    defaultBgImage: null,
    defaultBubbleStyle: 'classic',
    initialBubbles: [],
    highlightedStyles: ['classic', 'chat-blue', 'thought', 'caption'],
    primaryExport: 'png',
  },
  'no-watermark-speech-bubble': {
    slug: 'no-watermark-speech-bubble',
    defaultMode: 'free-bubbles',
    defaultMediaKind: 'empty',
    defaultBgImage: null,
    defaultBubbleStyle: 'classic',
    initialBubbles: [],
    highlightedStyles: ['classic', 'shout', 'thought', 'caption'],
    primaryExport: 'png',
  },
  'speech-bubble-generator': {
    slug: 'speech-bubble-generator',
    defaultMode: 'free-bubbles',
    defaultMediaKind: 'empty',
    defaultBgImage: null,
    defaultBubbleStyle: 'classic',
    initialBubbles: [],
    highlightedStyles: ['classic', 'thought', 'manga', 'pixel'],
    primaryExport: 'png',
  },
}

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
    defaultBubbleStyle: style,
    initialBubbles: bubbles,
    highlightedStyles: ['classic', 'thought', 'manga', 'shout'],
    primaryExport: example.intended_use === 'discord-sticker' ? 'gif' : 'png',
  }
}
