import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Add Speech Bubble to Photo Online — Editable & Free',
  description:
    'Add customizable speech bubbles and captions to any photo in seconds. Drag tails 360° to point at speakers, style fonts, and export PNG with no watermark.',
  path: '/add-speech-bubble-to-image/',
})

const crossLinks = [
  {
    href: '/',
    title: 'Speech Bubble Meme Generator',
    description: 'Create single or multi-bubble memes on photos and transparent canvases.',
  },
  {
    href: '/discord-speech-bubble-maker/',
    title: 'Discord Speech Bubble Maker',
    description: 'Make transparent edge cutouts and Discord-ready reaction GIFs.',
  },
  {
    href: '/transparent-speech-bubble-png/',
    title: 'Transparent Speech Bubble PNG',
    description: 'Build transparent background speech bubble stickers for videos and slides.',
  },
  {
    href: '/no-watermark-speech-bubble/',
    title: 'No Watermark Speech Bubble',
    description: 'Export crisp 2x PNG images with zero branding or watermarks.',
  },
  {
    href: '/speech-bubble-generator/',
    title: 'Speech Bubble Generator',
    description: 'Try 8 vector speech, thought, manga, shout, and pixel styles.',
  },
  {
    href: '/templates/',
    title: 'Examples & Templates',
    description: 'Start from two-person dialogue presets and customize the text.',
  },
]

const faqs = [
  {
    question: 'How do I point a speech bubble tail at a specific person or pet?',
    answer:
      'Click any bubble on the photo to reveal the blue tail handle, then drag it 360 degrees around the bubble to point directly toward the speaker.',
  },
  {
    question: 'How many speech bubbles can I add to one photo?',
    answer:
      'You can add up to 4 independent speech bubbles per photo, making two-person or group dialogue memes effortless.',
  },
  {
    question: 'Are my photos uploaded to a server?',
    answer:
      'No. All image loading, bubble editing, and PNG/GIF rendering happen locally in your browser.',
  },
  {
    question: 'Can I paste a photo straight from my clipboard?',
    answer:
      'Yes. Copy any image or screenshot and press Ctrl+V (or Cmd+V on Mac) anywhere on the page to load it immediately.',
  },
]

export default function AddSpeechBubbleToImagePage() {
  return (
    <ToolLandingPage
      pageUrl="https://speechmeme.org/add-speech-bubble-to-image/"
      h1="Add Speech Bubble to Photo"
      subtitle="Upload or paste any photo, add up to 4 dialogue bubbles, drag tails 360° toward speakers, and export free PNGs."
      preset={PAGE_PRESETS['add-speech-bubble-to-image']}
      appName="SpeechMeme Add Speech Bubble to Photo"
      appDescription="Add editable speech bubbles and multi-character dialogue to any photo online with 360-degree draggable tails and watermark-free PNG export."
      crossLinks={crossLinks}
      steps={[
        {
          title: 'Drop or Paste Your Photo',
          description:
            'Upload JPG, PNG, or WEBP files up to 15MB, or paste any screenshot directly into the canvas.',
        },
        {
          title: 'Position Bubbles & Drag Tails',
          description:
            'Move bubbles freely anywhere on the photo, resize corners, and drag the blue dot to point at each speaker.',
        },
        {
          title: 'Download or Copy to Clipboard',
          description:
            'Export a sharp 2x PNG with no watermark or copy it to clipboard with one click on desktop.',
        },
      ]}
      articleSections={[
        {
          heading: 'Turn any photo into a multi-character dialogue meme',
          paragraphs: [
            'Adding speech bubbles to a photo works best when you control both placement and tail direction. Instead of locking bubbles to the top edge, SpeechMeme lets you drag each bubble directly next to a face, resize it to fit your punchline, and pull the tail tip to any angle.',
            'Double-click any bubble to type inline, pick from Meme, Comic, Manga, or Clean fonts, and swap themes between classic white, dark mode, yellow, or blue chat bubbles.',
          ],
        },
      ]}
      faqs={faqs}
    />
  )
}
