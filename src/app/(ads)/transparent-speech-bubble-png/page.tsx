import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Transparent Speech Bubble PNG — Free Online Maker',
  description:
    'Make and download transparent background speech bubble PNGs online. Customize text, flip tails 360°, and export crisp stickers. Free, no signup, no watermark.',
  path: '/transparent-speech-bubble-png/',
})

const crossLinks = [
  {
    href: '/',
    title: 'Speech Bubble Meme Generator',
    description: 'Add editable bubbles onto any uploaded photo or reaction image.',
  },
  {
    href: '/discord-speech-bubble-maker/',
    title: 'Discord Speech Bubble Maker',
    description: 'Create transparent edge cutouts and Discord-ready GIFs.',
  },
  {
    href: '/add-speech-bubble-to-image/',
    title: 'Add Speech Bubble to Photo',
    description: 'Combine multi-character speech bubbles with your own photos.',
  },
  {
    href: '/no-watermark-speech-bubble/',
    title: 'No Watermark Speech Bubble',
    description: 'Download watermark-free transparent PNGs and GIFs instantly.',
  },
  {
    href: '/speech-bubble-generator/',
    title: 'Speech Bubble Generator',
    description: 'Explore Classic, Thought, Shout, Manga, Whisper, and Pixel shapes.',
  },
  {
    href: '/speech-bubble-png/',
    title: '84+ Transparent PNG Library',
    description: 'Download pre-rendered transparent speech, thought, and manga PNGs in 1 click.',
  },
  {
    href: '/templates/',
    title: 'Examples & Templates',
    description: 'Browse pre-built meme layouts and remix them in the studio.',
  },
]

const faqs = [
  {
    question: 'Does the exported PNG have a real transparent background?',
    answer:
      'Yes. When Transparent BG mode is active, SpeechMeme exports a true alpha-channel PNG with zero background color and automatically trims extra empty margins around your bubble.',
  },
  {
    question: 'Can I download a blank speech bubble PNG without text?',
    answer:
      'Yes. Clear the text inside the bubble or type your own custom caption, choose your bubble style and tail direction, and click Download PNG.',
  },
  {
    question: 'Where can I use transparent speech bubble PNGs?',
    answer:
      'They drop cleanly onto video timelines (CapCut, Premiere, DaVinci), design tools (Figma, Canva, Photoshop), slide decks, thumbnails, and social posts.',
  },
  {
    question: 'Can I flip the tail direction before downloading?',
    answer:
      'Yes. Click the flip icon in the selection toolbar or drag the blue tail handle anywhere around the bubble before exporting.',
  },
]

export default function TransparentSpeechBubblePngPage() {
  return (
    <ToolLandingPage
      pageUrl="https://speechmeme.org/transparent-speech-bubble-png/"
      h1="Transparent Speech Bubble PNG Maker"
      subtitle="Design custom-text or blank speech bubble stickers on a true alpha-transparent canvas and download crisp PNGs in 1 click."
      preset={PAGE_PRESETS['transparent-speech-bubble-png']}
      appName="SpeechMeme Transparent Speech Bubble PNG Maker"
      appDescription="Create and download transparent background speech bubble PNG stickers with customizable text, styles, colors, and 360-degree tails."
      crossLinks={crossLinks}
      steps={[
        {
          title: 'Pick Your Bubble Style & Color',
          description:
            'Choose Classic, Thought Cloud, Manga, Shout, Whisper, Chat, or Pixel on an alpha-transparent canvas.',
        },
        {
          title: 'Customize Text & Tail Angle',
          description:
            'Double-click to write your caption (or leave it blank), adjust stroke thickness, and drag the tail tip where you need it.',
        },
        {
          title: 'Download Tightly Cropped PNG',
          description:
            'Export a crisp 2x transparent PNG automatically cropped to your bubble bounds with zero watermark.',
        },
      ]}
      articleSections={[
        {
          heading: 'Editable transparent speech bubble PNGs ready for any project',
          paragraphs: [
            'Static stock sites force you to sign up just to download a fixed speech bubble image that points the wrong way or has no room for your text. SpeechMeme opens straight onto a transparent canvas so you can adjust size, tail angle, border thickness, and fill color before downloading.',
            'Need an empty speech bubble overlay? Simply clear the text and download. Need pre-styled dialogue for YouTube thumbnails, CapCut edits, or Figma mockups? Type right inside the bubble and export a clean, tightly cropped PNG sticker.',
          ],
        },
      ]}
      faqs={faqs}
    />
  )
}
