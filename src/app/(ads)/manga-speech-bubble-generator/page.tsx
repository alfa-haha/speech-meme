import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Manga & Anime Speech Bubble Generator (Free Online)',
  description:
    'Add crisp manga speech bubbles, shout bursts, and anime dialogue boxes to panels or screenshots. Free online studio with PNG & animated GIF export.',
  path: '/manga-speech-bubble-generator/',
})

const crossLinks = [
  {
    href: '/',
    title: 'Speech Bubble Meme Generator',
    description: 'Create reaction memes and multi-character dialogue in seconds.',
  },
  {
    href: '/comic-speech-bubble-maker/',
    title: 'Comic Speech Bubble Maker',
    description: 'Layer shout bursts, whispered asides, and classic comic dialogue.',
  },
  {
    href: '/thought-bubble-generator/',
    title: 'Thought Bubble Generator',
    description: 'Add inner-monologue cloud bubbles with 3-dot trails.',
  },
  {
    href: '/text-bubble-generator/',
    title: 'Text Bubble Generator',
    description: 'Customize fonts, stroke weights, and high-contrast meme text boxes.',
  },
  {
    href: '/speech-bubble-gif-maker/',
    title: 'Speech Bubble GIF Maker',
    description: 'Add manga or reaction bubbles directly onto animated GIFs.',
  },
  {
    href: '/transparent-speech-bubble-png/',
    title: 'Transparent Speech Bubble PNG',
    description: 'Download transparent manga bubble PNG overlays for edits.',
  },
]

const faqs = [
  {
    question: 'Which bubble styles work best for manga and anime edits?',
    answer:
      'Use Manga for sharp rectangular dialogue frames, Shout for spiky dramatic bursts, Whisper for dashed quiet thoughts, and Thought for classic inner monologues.',
  },
  {
    question: 'Can I add multiple manga dialogue bubbles on one panel?',
    answer:
      'Yes. Click + Add Bubble to add up to 4 bubbles per image and drag each tail tip toward the speaking character.',
  },
  {
    question: 'Can I customize border thickness and font style?',
    answer:
      'Yes. Switch between Manga, Meme, Comic, or Clean fonts, adjust font size, pick Thin/Med/Bold strokes, and switch between white, dark, or yellow themes.',
  },
  {
    question: 'Does it add any watermark to manga panels?',
    answer:
      'No. Exports are 100% watermark-free and processed privately inside your browser.',
  },
]

export default function MangaSpeechBubbleGeneratorPage() {
  return (
    <ToolLandingPage
      pageUrl="https://speechmeme.org/manga-speech-bubble-generator/"
      h1="Manga & Anime Speech Bubble Generator"
      subtitle="Add sharp manga panels, spiky shout bursts, and multi-bubble anime dialogue to screenshots or transparent PNGs."
      preset={PAGE_PRESETS['manga-speech-bubble-generator']}
      appName="SpeechMeme Manga Speech Bubble Generator"
      appDescription="Free online manga and anime speech bubble generator with sharp panel bubbles, shout bursts, and watermark-free PNG or GIF export."
      crossLinks={crossLinks}
      steps={[
        {
          title: 'Upload or Paste an Anime Screenshot',
          description:
            'Drag in a manga panel, anime frame, or reaction image — or press Ctrl+V to paste from your clipboard.',
        },
        {
          title: 'Pick Manga, Shout, or Whisper Style',
          description:
            'Type custom lines inline, adjust Bold stroke weight for dramatic contrast, and aim tails 360° at characters.',
        },
        {
          title: 'Export Clean PNG or Animated GIF',
          description:
            'Download a crisp 2x PNG or share-ready Discord GIF with zero watermarks and zero account prompts.',
        },
      ]}
      articleSections={[
        {
          heading: 'Sharp vector manga frames built for anime memes and edits',
          paragraphs: [
            'Rounded meme bubbles often look out of place on manga panels and anime screenshots. SpeechMeme provides angular Manga dialogue boxes alongside spiky 14-point Shout bursts and dashed Whisper bubbles so your parodies and translations match comic energy.',
            'Every vector border scales cleanly to 2x PNG resolution, and you can switch to Transparent BG anytime to export standalone manga speech bubble PNGs for video editors.',
          ],
        },
      ]}
      faqs={faqs}
    />
  )
}
