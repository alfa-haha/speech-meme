import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Bottom Speech Bubble Maker — Inverted Meme & Cutout',
  description:
    'Add upside-down bottom speech bubbles or transparent bottom cutouts to reply to messages below. Free Discord GIF & PNG export, no watermark.',
  path: '/bottom-speech-bubble-maker/',
})

const crossLinks = [
  {
    href: '/discord-speech-bubble-maker/',
    title: 'Discord Speech Bubble Maker',
    description: 'Create top, bottom, or both-edge transparent cutouts and reaction GIFs.',
  },
  {
    href: '/speech-bubble-gif-maker/',
    title: 'Speech Bubble GIF Maker',
    description: 'Add animated bottom cutouts or bubbles to looping multi-frame GIFs.',
  },
  {
    href: '/',
    title: 'Speech Bubble Meme Generator',
    description: 'Full studio for freely positioned bubbles and 360° draggable tails.',
  },
  {
    href: '/transparent-speech-bubble-png/',
    title: 'Transparent Speech Bubble PNG',
    description: 'Download upside-down or custom-angle transparent speech bubble PNGs.',
  },
  {
    href: '/add-speech-bubble-to-image/',
    title: 'Add Speech Bubble to Photo',
    description: 'Place dialogue bubbles anywhere on photos and screenshots.',
  },
  {
    href: '/templates/',
    title: 'Speech Bubble Meme Templates',
    description: 'Browse ready-to-edit reaction and two-person dialogue templates.',
  },
]

const faqs = [
  {
    question: 'When should I use a bottom speech bubble instead of a top one?',
    answer:
      'Bottom speech bubbles and cutouts point upward toward your image or downward toward the message below in Discord, making them perfect for quoting or reacting to replies underneath.',
  },
  {
    question: 'Can I make an upside-down transparent cutout on the bottom edge?',
    answer:
      'Yes. This page opens directly in Bottom Discord Cutout mode with real alpha transparency along the bottom edge and upward-pointing tail.',
  },
  {
    question: 'Can I switch between Bottom and Both (Top & Bottom) edges?',
    answer:
      'Yes. Click Top, Bottom, or Both in the Edge Position controls, and pick Left, Center, or Right tail alignment.',
  },
  {
    question: 'Can I also drag a normal text bubble below a character?',
    answer:
      'Yes. Switch to Bubbles & Text anytime and drag the blue tail handle upward 360 degrees to make an upside-down text bubble anywhere on the canvas.',
  },
]

export default function BottomSpeechBubbleMakerPage() {
  return (
    <ToolLandingPage
      pageUrl="https://speechmeme.org/bottom-speech-bubble-maker/"
      h1="Bottom Speech Bubble Maker"
      subtitle="Punch inverted bottom-edge speech cutouts or point text bubbles upward — ideal for Discord replies and upside-down memes."
      preset={PAGE_PRESETS['bottom-speech-bubble-maker']}
      appName="SpeechMeme Bottom Speech Bubble Maker"
      appDescription="Create upside-down bottom speech bubbles and transparent bottom-edge Discord cutouts with instant GIF and PNG export."
      crossLinks={crossLinks}
      steps={[
        {
          title: 'Upload or Paste a Reaction Photo or GIF',
          description:
            'Drop in a photo, screenshot, or animated GIF (or press Ctrl+V) to apply a bottom cutout immediately.',
        },
        {
          title: 'Tune Bottom Tail & Depth',
          description:
            'Pick Left, Center, or Right tail alignment, Rounded or Boxy shape, and Slim/Normal/Big depth.',
        },
        {
          title: 'Export Discord GIF or PNG',
          description:
            'Download a star-ready Discord GIF or transparent PNG with zero watermarks and instant dark-mode preview.',
        },
      ]}
      articleSections={[
        {
          heading: 'Upside-down bottom cutouts and upward-pointing bubbles',
          paragraphs: [
            'Sometimes the punchline belongs above the next chat message rather than below the previous one. Bottom Speech Bubble Maker pre-configures Discord Cutout mode on the bottom edge with true alpha transparency so the chat background seamlessly blends in.',
            'Need custom text inside an inverted bubble? Switch to Bubbles & Text and drag the blue tail dot upward to flip any of the 8 vector styles.',
          ],
        },
      ]}
      faqs={faqs}
    />
  )
}
