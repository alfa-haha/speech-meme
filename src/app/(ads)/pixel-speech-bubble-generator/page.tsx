import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Pixel Speech Bubble Generator — 8-Bit RPG Text Boxes',
  description:
    'Create retro 8-bit pixel speech bubbles and RPG dialogue boxes online. Customize text, colors, and tails, then export transparent PNG or GIF free.',
  path: '/pixel-speech-bubble-generator/',
})

const crossLinks = [
  {
    href: '/',
    title: 'Speech Bubble Meme Generator',
    description: 'Create dialogue memes with all 8 vector speech bubble styles.',
  },
  {
    href: '/manga-speech-bubble-generator/',
    title: 'Manga Speech Bubble Generator',
    description: 'Sharp manga frames and spiky anime shout bursts.',
  },
  {
    href: '/discord-speech-bubble-maker/',
    title: 'Discord Speech Bubble Maker',
    description: 'Make transparent edge cutouts and Discord Favorites reaction GIFs.',
  },
  {
    href: '/speech-bubble-gif-maker/',
    title: 'Speech Bubble GIF Maker',
    description: 'Put pixel or classic speech bubbles onto animated GIFs.',
  },
  {
    href: '/transparent-speech-bubble-png/',
    title: 'Transparent Speech Bubble PNG',
    description: 'Export crisp retro pixel bubble PNGs on a transparent canvas.',
  },
  {
    href: '/speech-bubble-png/',
    title: 'Transparent PNG Library (80+)',
    description: 'Download 80+ pre-rendered transparent speech bubble PNG assets.',
  },
]

const faqs = [
  {
    question: 'Can I export pixel speech bubbles with a transparent background?',
    answer:
      'Yes. Toggle Transparent BG beneath the canvas and download a razor-sharp 2x PNG sticker with stepped pixel corners and zero background.',
  },
  {
    question: 'Can I make dark-mode RPG dialogue boxes?',
    answer:
      'Yes. Pick the Dark theme swatch in the controls panel to flip the pixel box to a dark background with crisp white text and border.',
  },
  {
    question: 'Does the pixel bubble tail move freely?',
    answer:
      'Yes. Drag the blue dot handle 360 degrees around the pixel box to point the stepped pixel tail toward any sprite or character.',
  },
  {
    question: 'Are pixel speech bubbles usable on animated GIFs?',
    answer:
      'Yes. Upload a gaming GIF and add pixel dialogue boxes on top, then click Export Discord GIF to preserve animation.',
  },
]

export default function PixelSpeechBubbleGeneratorPage() {
  return (
    <ToolLandingPage
      pageUrl="https://speechmeme.org/pixel-speech-bubble-generator/"
      h1="Pixel Speech Bubble Generator"
      subtitle="Design retro 8-bit RPG dialogue boxes with stepped pixel borders — add to gaming clips, screenshots, or transparent PNGs."
      preset={PAGE_PRESETS['pixel-speech-bubble-generator']}
      appName="SpeechMeme Pixel Speech Bubble Generator"
      appDescription="Free online 8-bit pixel speech bubble and retro RPG dialogue box generator with transparent PNG and animated GIF export."
      crossLinks={crossLinks}
      steps={[
        {
          title: 'Load a Game Screenshot, GIF, or Blank Canvas',
          description:
            'Upload a screenshot or animated gaming GIF, paste with Ctrl+V, or switch to Transparent BG for sprite overlays.',
        },
        {
          title: 'Customize 8-Bit Pixel Text & Theme',
          description:
            'Double-click to type retro dialogue, swap between White, Dark, or Yellow RPG themes, and aim the pixel tail.',
        },
        {
          title: 'Export Crisp PNG or Discord GIF',
          description:
            'Download a watermark-free 2x PNG or looping animated GIF ready for Discord, Twitch, and YouTube.',
        },
      ]}
      articleSections={[
        {
          heading: 'Retro 8-bit dialogue boxes for gaming memes and thumbnails',
          paragraphs: [
            'Classic RPG dialogue boxes instantly evoke nostalgia across gaming channels, Discord servers, and stream thumbnails. SpeechMeme draws true stepped pixel corners and pixel tails in crisp vector geometry so edges never blur when exported at 2x.',
            'Switch between light and dark RPG themes, stack multiple character lines with + Add Bubble, or export standalone transparent PNG overlays.',
          ],
        },
      ]}
      faqs={faqs}
    />
  )
}
