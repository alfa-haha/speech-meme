import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'No Watermark Speech Bubble Maker — Free Online Editor',
  description:
    'Create speech bubble memes and comic captions with zero watermarks and no signup. Private in-browser editing with instant PNG & GIF export.',
  path: '/no-watermark-speech-bubble/',
})

const crossLinks = [
  {
    href: '/',
    title: 'Speech Bubble Meme Generator',
    description: 'Full studio for speech, thought, manga, and multi-bubble dialogue memes.',
  },
  {
    href: '/discord-speech-bubble-maker/',
    title: 'Discord Speech Bubble Maker',
    description: 'Create transparent edge cutouts and favorite-ready Discord GIFs.',
  },
  {
    href: '/transparent-speech-bubble-png/',
    title: 'Transparent Speech Bubble PNG',
    description: 'Export blank or custom-text transparent PNG speech stickers.',
  },
  {
    href: '/add-speech-bubble-to-image/',
    title: 'Add Speech Bubble to Photo',
    description: 'Place up to 4 dialogue bubbles directly next to people or pets.',
  },
  {
    href: '/speech-bubble-generator/',
    title: 'Speech Bubble Generator',
    description: 'Explore all 8 vector bubble styles and quick-start meme presets.',
  },
  {
    href: '/templates/',
    title: 'Examples & Templates',
    description: 'Remix clean, watermark-free meme templates in seconds.',
  },
]

const faqs = [
  {
    question: 'Does SpeechMeme add any watermark to free exports?',
    answer:
      'Never. Every PNG download, clipboard copy, and Discord GIF export is 100% watermark-free with no login or upgrade required.',
  },
  {
    question: 'Do I have to create an account to export full resolution?',
    answer:
      'No account is needed. Export crisp 2x PNG images or Discord GIFs immediately from the studio.',
  },
  {
    question: 'Is my image kept private?',
    answer:
      'Yes. Your images and bubble text stay inside your browser and are never uploaded to SpeechMeme servers.',
  },
  {
    question: 'Can I copy the watermark-free PNG straight to clipboard?',
    answer:
      'Yes, on desktop browsers click Copy PNG to paste directly into Discord, Slack, Reddit, or docs without saving a file first.',
  },
]

export default function NoWatermarkSpeechBubblePage() {
  return (
    <ToolLandingPage
      pageUrl="https://speechmeme.org/no-watermark-speech-bubble/"
      h1="No Watermark Speech Bubble Maker"
      subtitle="Create and export clean speech bubble memes in seconds — zero watermarks, zero sign-ups, and 100% browser-private."
      preset={PAGE_PRESETS['no-watermark-speech-bubble']}
      appName="SpeechMeme No Watermark Speech Bubble Maker"
      appDescription="Free watermark-free speech bubble meme maker running privately in your browser with PNG and GIF export."
      crossLinks={crossLinks}
      steps={[
        {
          title: 'Upload or Paste Any Image',
          description:
            'Drop in a JPG, PNG, or WEBP photo or press Ctrl+V to paste directly from your clipboard.',
        },
        {
          title: 'Style Bubbles & Text',
          description:
            'Pick from 8 vector bubble styles, double-click to edit text, and position tails anywhere on the image.',
        },
        {
          title: 'Export With Zero Watermarks',
          description:
            'Download clean PNG or GIF files or copy directly to your desktop clipboard with zero branding overlays.',
        },
      ]}
      articleSections={[
        {
          heading: 'Clean meme exports without watermarks or paywalls',
          paragraphs: [
            'Nothing ruins a reaction meme faster than a corner logo slapped over the punchline. SpeechMeme exports clean, sharp images and transparent stickers with no watermarks, no trial limits, and no account registration.',
            'Because rendering runs locally in your browser on HTML5 Canvas, exporting is instant and keeps your personal photos or screenshots off remote servers.',
          ],
        },
      ]}
      faqs={faqs}
    />
  )
}
