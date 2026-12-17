import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Free Online Speech Bubble Generator — PNG & GIF',
  description:
    'Generate speech, thought, manga, shout, and chat bubbles on any photo or transparent background. Multi-bubble dialogue, 360° tails, no watermark.',
  path: '/speech-bubble-generator/',
})

const crossLinks = [
  {
    href: '/',
    title: 'Speech Bubble Meme Generator',
    description: 'Start editing right away with our flagship meme studio.',
  },
  {
    href: '/discord-speech-bubble-maker/',
    title: 'Discord Speech Bubble Maker',
    description: 'Create transparent edge cutouts and Discord-ready GIFs.',
  },
  {
    href: '/transparent-speech-bubble-png/',
    title: 'Transparent Speech Bubble PNG',
    description: 'Download custom transparent PNG speech bubble stickers.',
  },
  {
    href: '/add-speech-bubble-to-image/',
    title: 'Add Speech Bubble to Photo',
    description: 'Add dialogue bubbles directly onto photos and reaction images.',
  },
  {
    href: '/no-watermark-speech-bubble/',
    title: 'No Watermark Speech Bubble',
    description: 'Export crisp 2x images with zero watermarks or login prompts.',
  },
  {
    href: '/templates/',
    title: 'Examples & Templates',
    description: 'Browse ready-to-edit reaction and two-person dialogue presets.',
  },
]

const faqs = [
  {
    question: 'What speech bubble styles are included?',
    answer:
      'The generator includes 8 parametric vector styles: Classic, Thought Cloud, Shout Burst, Manga, Whisper (dashed), Chat Blue, Pixel (8-bit), and Caption banners.',
  },
  {
    question: 'Can I mix different bubble styles on the same image?',
    answer:
      'Yes. Each bubble (up to 4 per image) has its own independent style, font, color theme, size, and tail position.',
  },
  {
    question: 'Can I export a transparent bubble without a background photo?',
    answer:
      'Yes. Click Transparent BG under the canvas to remove the background photo and export a tightly cropped transparent PNG.',
  },
  {
    question: 'Does the generator work on mobile phones?',
    answer:
      'Yes. On mobile screens, the canvas stays pinned near the top while bubble styles, text editing, and colors switch cleanly in the bottom drawer.',
  },
]

export default function SpeechBubbleGeneratorPage() {
  return (
    <ToolLandingPage
      pageUrl="https://speechmeme.org/speech-bubble-generator/"
      h1="Online Speech Bubble Generator"
      subtitle="Mix Classic, Thought, Manga, Shout, Whisper, Chat, and Pixel bubbles on one canvas — free, fast, and watermark-free."
      preset={PAGE_PRESETS['speech-bubble-generator']}
      appName="SpeechMeme Speech Bubble Generator"
      appDescription="Free online speech bubble generator supporting 8 vector bubble styles, multi-character dialogue, 360-degree tails, and transparent PNG or GIF export."
      crossLinks={crossLinks}
      steps={[
        {
          title: 'Choose a Style or Upload Media',
          description:
            'Start with the multi-bubble preset or upload/paste any photo, meme, or blank transparent canvas.',
        },
        {
          title: 'Mix Up to 4 Vector Bubbles',
          description:
            'Pair a Manga or Shout bubble with a Thought Cloud, customize fonts and borders, and drag tails toward each character.',
        },
        {
          title: 'Export PNG or Discord GIF',
          description:
            'Save a high-res PNG, copy directly to desktop clipboard, or export a Discord-compatible GIF.',
        },
      ]}
      articleSections={[
        {
          heading: 'Eight expressive vector bubble styles in one lightweight studio',
          paragraphs: [
            'Different jokes call for different bubble shapes. Use Classic rounded bubbles for everyday memes, Thought Clouds with trailing dots for inner monologues, jagged Shout bursts for hype reactions, Manga frames for anime edits, dashed Whisper bubbles for sarcastic asides, and 8-bit Pixel boxes for gaming humor.',
            'Every shape is generated mathematically as crisp vector SVG and rasterized to high-resolution Canvas on export, so edges stay razor sharp at any size.',
          ],
        },
      ]}
      faqs={faqs}
    />
  )
}
