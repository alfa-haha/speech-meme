import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Text Bubble Generator — Add Custom Text Bubbles Free',
  description:
    'Generate custom text bubbles with editable fonts, sizes, stroke weights, and colors. Drag tails 360° and export transparent PNG or GIF free.',
  path: '/text-bubble-generator/',
})

const crossLinks = [
  {
    href: '/',
    title: 'Speech Bubble Meme Generator',
    description: 'Full studio for speech, thought, manga, and Discord cutout memes.',
  },
  {
    href: '/add-speech-bubble-to-image/',
    title: 'Add Speech Bubble to Photo',
    description: 'Place up to 4 editable text bubbles on any photo or screenshot.',
  },
  {
    href: '/transparent-speech-bubble-png/',
    title: 'Transparent Speech Bubble PNG',
    description: 'Create standalone transparent text bubble stickers with no background.',
  },
  {
    href: '/comic-speech-bubble-maker/',
    title: 'Comic Speech Bubble Maker',
    description: 'Style expressive comic shout, whisper, and dialogue bubbles.',
  },
  {
    href: '/thought-bubble-generator/',
    title: 'Thought Bubble Generator',
    description: 'Turn inner thoughts into cloud bubbles with trailing dots.',
  },
  {
    href: '/no-watermark-speech-bubble/',
    title: 'No Watermark Speech Bubble',
    description: 'Export crisp 2x images with zero logos or paywalls.',
  },
]

const faqs = [
  {
    question: 'How do I edit text inside a text bubble?',
    answer:
      'Double-click any bubble directly on the canvas to type inline, or edit the Bubble Text box in the right-hand controls panel.',
  },
  {
    question: 'What text styling options are included?',
    answer:
      'You can switch between 4 fonts (Meme, Comic, Manga, Clean), drag the font size slider from 14 to 52, pick 5 color themes (White, Dark, Yellow, Chat Blue, Clear), and adjust border stroke width.',
  },
  {
    question: 'Can I make a text bubble with no tail?',
    answer:
      'Yes. Select the Caption style or toggle Bubble Tail to Off in the controls panel for clean rectangular text callouts.',
  },
  {
    question: 'Is there any limit on exports?',
    answer:
      'No. Export unlimited transparent PNGs, clipboard copies, or GIFs for free with zero watermarks.',
  },
]

export default function TextBubbleGeneratorPage() {
  return (
    <ToolLandingPage
      pageUrl="https://speechmeme.org/text-bubble-generator/"
      h1="Text Bubble Generator"
      subtitle="Type inside customizable text bubbles, pick bold meme fonts and color themes, and export crisp PNG or GIF files."
      preset={PAGE_PRESETS['text-bubble-generator']}
      appName="SpeechMeme Text Bubble Generator"
      appDescription="Online text bubble generator with inline typing, font and color themes, 360-degree tails, and watermark-free PNG or GIF export."
      crossLinks={crossLinks}
      steps={[
        {
          title: 'Start With a Photo or Blank Canvas',
          description:
            'Upload an image, paste with Ctrl+V, or toggle Transparent BG to generate a standalone text bubble sticker.',
        },
        {
          title: 'Type & Style Your Text Bubble',
          description:
            'Double-click to write your caption, swap between Meme, Comic, Manga, or Clean fonts, and pick a color theme.',
        },
        {
          title: 'Download PNG or Copy Instantly',
          description:
            'Export a sharp 2x PNG with automatic word wrapping or copy straight to clipboard on desktop.',
        },
      ]}
      articleSections={[
        {
          heading: 'Fast, legible text bubbles without clunky image editors',
          paragraphs: [
            'Most generic speech bubble tools either slap a static uneditable PNG over your photo or force you to manually layer separate text boxes over a fixed shape. SpeechMeme binds text directly inside each vector bubble with automatic word wrapping and font-size fitting.',
            'Whether you need a bright yellow punchline bubble, a dark-mode chat callout, or a clean white caption sticker, you can adjust typography, padding, and tail angle in one place.',
          ],
        },
      ]}
      faqs={faqs}
    />
  )
}
