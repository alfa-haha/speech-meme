import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Comic Speech Bubble Maker — Shout, Whisper & Dialogue',
  description:
    'Create comic-strip memes with spiky shout bursts, dashed whisper bubbles, and multi-character dialogue. Free browser studio with PNG & GIF export.',
  path: '/comic-speech-bubble-maker/',
})

const crossLinks = [
  {
    href: '/',
    title: 'Speech Bubble Meme Generator',
    description: 'Create single or multi-bubble memes on photos and GIFs.',
  },
  {
    href: '/manga-speech-bubble-generator/',
    title: 'Manga Speech Bubble Generator',
    description: 'Sharp manga panel bubbles and intense anime action bursts.',
  },
  {
    href: '/thought-bubble-generator/',
    title: 'Thought Bubble Generator',
    description: 'Add comic thinking clouds with 3 trailing dots.',
  },
  {
    href: '/text-bubble-generator/',
    title: 'Text Bubble Generator',
    description: 'Fine-tune meme fonts, colors, sizes, and border weights.',
  },
  {
    href: '/add-speech-bubble-to-image/',
    title: 'Add Speech Bubble to Photo',
    description: 'Place dialogue bubbles next to real photos and screenshots.',
  },
  {
    href: '/transparent-speech-bubble-png/',
    title: 'Transparent Speech Bubble PNG',
    description: 'Export comic speech bubbles as transparent PNG overlays.',
  },
]

const faqs = [
  {
    question: 'What comic bubble styles can I mix together?',
    answer:
      'Mix Shout (spiky explosion bursts), Whisper (dashed quiet bubbles), Classic rounded speech bubbles, Thought clouds, and Manga panels on the same canvas.',
  },
  {
    question: 'How many characters can speak in one comic image?',
    answer:
      'You can add up to 4 independent bubbles per image, each with its own style, font, color theme, and 360-degree tail direction.',
  },
  {
    question: 'Can I flip a comic bubble tail to the opposite side?',
    answer:
      'Yes. Click the flip icon in the floating bubble toolbar or drag the blue tail dot directly to either side.',
  },
  {
    question: 'Is this comic bubble maker free for memes and thumbnails?',
    answer:
      'Yes. Exports are free, 2x crisp PNG or GIF, and completely free of watermarks.',
  },
]

export default function ComicSpeechBubbleMakerPage() {
  return (
    <ToolLandingPage
      pageUrl="https://speechmeme.org/comic-speech-bubble-maker/"
      h1="Comic Speech Bubble Maker"
      subtitle="Pair spiky Shout bursts, dashed Whisper asides, and classic comic dialogue on any photo or panel — free and watermark-free."
      preset={PAGE_PRESETS['comic-speech-bubble-maker']}
      appName="SpeechMeme Comic Speech Bubble Maker"
      appDescription="Free online comic speech bubble maker supporting spiky shout bursts, dashed whisper bubbles, multi-character dialogue, and PNG/GIF export."
      crossLinks={crossLinks}
      steps={[
        {
          title: 'Upload a Photo or Comic Panel',
          description:
            'Drop in a multi-person photo, cartoon screenshot, or use the preloaded expectation-vs-reality dialogue setup.',
        },
        {
          title: 'Combine Shout, Whisper & Dialogue',
          description:
            'Select each bubble independently to assign Shout bursts, Whisper dashes, or Comic fonts and drag tails 360°.',
        },
        {
          title: 'Export Crisp Comic PNG or GIF',
          description:
            'Download a high-resolution watermark-free PNG, copy straight to clipboard, or export a Discord GIF.',
        },
      ]}
      articleSections={[
        {
          heading: 'Comic-book expression with shout bursts and whispered punchlines',
          paragraphs: [
            'Good comic timing relies on visual contrast: a loud yellow Shout burst paired with a quiet dashed Whisper bubble sells the punchline before the reader even finishes the sentence. SpeechMeme lets you style up to 4 bubbles independently on one canvas.',
            'Drag corner handles to resize any bubble, double-click to edit dialogue inline, and use Undo/Redo (Ctrl+Z) freely while dialing in your layout.',
          ],
        },
      ]}
      faqs={faqs}
    />
  )
}
