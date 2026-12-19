import {
  exampleCategoryOptions,
  exampleTemplates,
  type ExampleCategoryId,
  type ExampleTemplate,
} from './examples'
import { exampleTemplateToPreset } from '@/lib/presets/pagePresets'
import type { PagePresetConfig } from '@/lib/studio/types'

export interface TemplateEntry {
  slug: string
  title: string
  seoTitle: string
  description: string
  category: ExampleCategoryId
  microCopy: string
  tags: string[]
  previewImg: string
  preset: PagePresetConfig
  useCases: string[]
  faqs: Array<{ question: string; answer: string }>
}

const EXAMPLE_TO_TEMPLATE_META: Record<
  string,
  { slug: string; seoTitle: string; useCases: string[] }
> = {
  discord_surprised_cat: {
    slug: 'surprised-cat-speech-bubble',
    seoTitle: 'Surprised Cat Speech Bubble Template — Free Remix',
    useCases: ['Discord WTF reaction replies', 'Shocked group chat comebacks', 'One-click reaction stickers'],
  },
  discord_agreening_dog: {
    slug: 'agreeing-dog-speech-bubble',
    seoTitle: 'Agreeing Dog Speech Bubble Template — Free Remix',
    useCases: ['Casual approval memes', 'Wholesome Discord replies', 'Quick pet reaction images'],
  },
  discord_excited_lfg: {
    slug: 'excited-lfg-speech-bubble',
    seoTitle: 'Excited LFG Speech Bubble Template — Free Remix',
    useCases: ['Gaming party invites', 'Launch celebration memes', 'Hype Discord channels'],
  },
  dialogue_quick_question: {
    slug: 'quick-question-dialogue-bubble',
    seoTitle: 'Quick Question Dialogue Meme Template — Free Remix',
    useCases: ['Work Slack & Teams jokes', 'Two-person banter memes', 'DM expectation punchlines'],
  },
  dialogue_phone_reality: {
    slug: 'phone-vs-reality-dialogue-bubble',
    seoTitle: 'Phone vs Reality Speech Bubble Template — Free Remix',
    useCases: ['Expectation vs reality jokes', 'Relatable social captions', 'Two-bubble comic edits'],
  },
  dialogue_lazy_weekend: {
    slug: 'lazy-weekend-thought-bubble',
    seoTitle: 'Lazy Weekend Thought Bubble Template — Free Remix',
    useCases: ['Weekend mood memes', 'Inner monologue jokes', 'Two-choice procrastination humor'],
  },
  overlay_monday_mood: {
    slug: 'monday-mood-sticker-bubble',
    seoTitle: 'Monday Mood Speech Bubble Template — Free Remix',
    useCases: ['Monday coffee reactions', 'Transparent mood stickers', 'Workday Slack drops'],
  },
  dialogue_proper_quick: {
    slug: 'two-person-argument-bubble',
    seoTitle: 'Two-Person Argument Speech Bubble Template — Remix',
    useCases: ['Team workflow debates', 'Side-by-side hot takes', 'Two-speaker comic memes'],
  },
}

function buildFromLegacyExample(example: ExampleTemplate): TemplateEntry {
  const meta = EXAMPLE_TO_TEMPLATE_META[example.example_id] ?? {
    slug: example.example_id.replace(/_/g, '-'),
    seoTitle: `${example.title} Speech Bubble Template`,
    useCases: ['Reaction memes', 'Dialogue edits'],
  }

  return {
    slug: meta.slug,
    title: example.title,
    seoTitle: meta.seoTitle,
    description: `${example.micro_copy} Customize text, bubble style, and tail direction online — free PNG & GIF export with no watermark.`,
    category: example.category,
    microCopy: example.micro_copy,
    tags: example.tags,
    previewImg: example.preview_img,
    preset: exampleTemplateToPreset(example),
    useCases: meta.useCases,
    faqs: [
      {
        question: `How do I customize the "${example.title}" speech bubble template?`,
        answer:
          'Double-click any speech bubble inside the studio above to replace the text inline, drag the blue tail dot to aim at your target, and click Download PNG or Discord GIF.',
      },
      {
        question: 'Can I add extra bubbles or switch to Discord Cutout mode?',
        answer:
          'Yes. Click + Add Bubble to add up to 4 bubbles, or switch to the Discord Cutout tab to apply a transparent edge cutout on the same image.',
      },
      {
        question: 'Does exporting this template add a SpeechMeme watermark?',
        answer:
          'No. Every PNG download, desktop clipboard copy, and Discord GIF export is 100% watermark-free.',
      },
    ],
  }
}

const EXTRA_TEMPLATES: TemplateEntry[] = [
  {
    slug: 'animated-nodding-cat-gif-bubble',
    title: 'Animated Nodding Cat GIF',
    seoTitle: 'Animated Nodding Cat GIF Speech Bubble Template',
    description:
      'Add custom speech bubbles or transparent Discord cutouts onto a looping animated nodding cat GIF. Export under 10MB free.',
    category: 'discord-reaction',
    microCopy: 'Looping animated cat GIF ready for Discord Favorites, agreement replies, and hype captions.',
    tags: ['Animated GIF', 'Discord'],
    previewImg: '/examples/animated/cat-nod-demo.gif',
    preset: {
      slug: 'tpl-animated-nodding-cat',
      defaultMode: 'free-bubbles',
      defaultBgImage: '/examples/animated/cat-nod-demo.gif',
      initialBubbles: [
        {
          style: 'classic',
          text: 'YES!! TOTALLY!',
          x: 52,
          y: 21,
          width: 56,
          height: 22,
          tailTip: { x: 46, y: 44 },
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
      highlightedStyles: ['classic', 'shout', 'thought', 'manga'],
      primaryExport: 'gif',
    },
    useCases: ['Animated Discord Favorites', 'Looping agreement reactions', 'Custom animated meme GIFs'],
    faqs: [
      {
        question: 'Does this template export as a looping animated GIF?',
        answer:
          'Yes! Click Export Discord GIF to composite your custom text bubble onto all 12 animation frames locally in your browser.',
      },
      {
        question: 'Can I switch this animated cat to Discord Cutout mode?',
        answer:
          'Yes. Click Discord Cutout in the top studio bar to punch a transparent speech cutout across every frame of the animation.',
      },
      {
        question: 'Is the exported animated GIF small enough for Discord?',
        answer:
          'Yes. SpeechMeme optimizes animated exports under 480px and well below Discord’s 10MB limit.',
      },
    ],
  },
  {
    slug: 'transparent-sticker-speech-bubble',
    title: 'Blank Transparent Sticker',
    seoTitle: 'Transparent Sticker Speech Bubble Template — Free',
    description:
      'Start on a blank alpha-transparent canvas to craft custom text speech, thought, or manga bubble PNG stickers in seconds.',
    category: 'overlay-sticker',
    microCopy: 'Clean alpha-transparent sticker template for CapCut, Figma, thumbnails, and Discord overlays.',
    tags: ['Transparent PNG', 'Sticker'],
    previewImg: '/assets/bubbles/classic-bl-white-512.png',
    preset: {
      slug: 'tpl-transparent-sticker',
      defaultMode: 'free-bubbles',
      defaultMediaKind: 'transparent',
      defaultBgImage: null,
      defaultBubbleStyle: 'classic',
      initialBubbles: [
        {
          style: 'classic',
          text: 'WAIT FOR IT...',
          x: 50,
          y: 42,
          width: 56,
          height: 30,
          tailTip: { x: 38, y: 74 },
          showTail: true,
          font: 'comic',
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
    useCases: ['CapCut & Premiere video stickers', 'Figma & Canva slide callouts', 'YouTube thumbnail overlays'],
    faqs: [
      {
        question: 'Will the exported PNG have a transparent background?',
        answer:
          'Yes. The template starts in Transparent BG mode and automatically trims extra margins around your bubble and tail.',
      },
      {
        question: 'Can I swap to a Thought Cloud or Manga bubble?',
        answer:
          'Yes. Click any of the 8 vector styles in the right-hand Bubble Style panel before downloading.',
      },
      {
        question: 'Can I copy the transparent PNG straight to clipboard?',
        answer:
          'Yes, on desktop browsers click Copy PNG to paste directly into Figma, Discord, or Google Slides.',
      },
    ],
  },
]

export const TEMPLATE_ENTRIES: TemplateEntry[] = [
  ...exampleTemplates.map(buildFromLegacyExample),
  ...EXTRA_TEMPLATES,
]

export const templateCategoryOptions = exampleCategoryOptions

export function getTemplateBySlug(slug: string): TemplateEntry | undefined {
  return TEMPLATE_ENTRIES.find((item) => item.slug === slug)
}
