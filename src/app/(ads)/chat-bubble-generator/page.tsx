import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Chat Bubble Generator — Custom Dialogue & Meme Bubbles',
  description:
    'Generate blue and white chat dialogue bubbles on any photo or transparent background. Drag tails 360° and export clean PNG or GIF free.',
  path: '/chat-bubble-generator/',
})

const crossLinks = [
  {
    href: '/',
    title: 'Speech Bubble Meme Generator',
    description: 'Create dialogue memes with 8 vector styles and inline typing.',
  },
  {
    href: '/text-bubble-generator/',
    title: 'Text Bubble Generator',
    description: 'Customize fonts, sizes, stroke weights, and color themes.',
  },
  {
    href: '/add-speech-bubble-to-image/',
    title: 'Add Speech Bubble to Photo',
    description: 'Drop multi-person dialogue bubbles directly onto photos.',
  },
  {
    href: '/comic-speech-bubble-maker/',
    title: 'Comic Speech Bubble Maker',
    description: 'Pair shout bursts, whisper bubbles, and classic comic banter.',
  },
  {
    href: '/transparent-speech-bubble-png/',
    title: 'Transparent Speech Bubble PNG',
    description: 'Export standalone transparent chat bubble PNGs for overlays.',
  },
  {
    href: '/speech-bubble-png/',
    title: 'Transparent PNG Library (80+)',
    description: 'Browse and customize 80+ transparent speech bubble PNGs.',
  },
]

const faqs = [
  {
    question: 'Can I make two-sided blue and white chat bubbles on one image?',
    answer:
      'Yes. Add up to 4 chat bubbles, assign Chat Blue or White/Dark themes to each side, and aim each tail toward left or right speakers.',
  },
  {
    question: 'Can I export transparent chat bubble PNGs for video overlays?',
    answer:
      'Yes. Click Transparent BG under the canvas to remove the background photo and download a tightly cropped alpha-transparent PNG.',
  },
  {
    question: 'Which font looks cleanest for modern chat bubbles?',
    answer:
      'Use the Clean font preset (Inter/system sans-serif) for crisp modern messaging bubbles, or switch to Comic/Meme for playful reactions.',
  },
  {
    question: 'Is this chat bubble generator free and private?',
    answer:
      'Yes. Everything processes locally in your browser with zero sign-up and zero watermarks.',
  },
]

export default function ChatBubbleGeneratorPage() {
  return (
    <ToolLandingPage
      pageUrl="https://speechmeme.org/chat-bubble-generator/"
      h1="Chat Bubble Generator"
      subtitle="Build blue and white chat-style dialogue bubbles over photos or transparent PNGs — editable, fast, and watermark-free."
      preset={PAGE_PRESETS['chat-bubble-generator']}
      appName="SpeechMeme Chat Bubble Generator"
      appDescription="Online chat bubble generator for blue and white messaging bubbles, two-sided dialogue memes, and transparent PNG overlays."
      crossLinks={crossLinks}
      steps={[
        {
          title: 'Upload a Photo or Use Blank Transparent BG',
          description:
            'Drop in a reaction photo, paste a screenshot with Ctrl+V, or toggle Transparent BG for standalone chat stickers.',
        },
        {
          title: 'Style Chat Blue & Reply Bubbles',
          description:
            'Double-click to type dialogue, switch between Clean or Comic fonts, and drag tails toward each speaker.',
        },
        {
          title: 'Export Crisp PNG or Copy to Clipboard',
          description:
            'Download a 2x watermark-free PNG or copy straight into Discord, Slack, Figma, or slides.',
        },
      ]}
      articleSections={[
        {
          heading: 'Modern chat bubbles for dialogue memes and UI overlays',
          paragraphs: [
            'Clean rounded messaging bubbles with curved corner tails give memes, thumbnails, and explainer graphics an instantly recognizable chat feel. SpeechMeme lets you pair Chat Blue replies with classic white or dark-mode bubbles on a single canvas.',
            'Because each bubble has independent coordinates, theme colors, and a 360-degree tail handle, you can build crisp two-person conversations in under 30 seconds.',
          ],
        },
      ]}
      faqs={faqs}
    />
  )
}
