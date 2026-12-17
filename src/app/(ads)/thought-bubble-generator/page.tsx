import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Thought Bubble Generator — Add Thinking Bubbles Free',
  description:
    'Add editable cloud thought bubbles and trailing dots to any photo or meme. Drag the thinking trail 360° toward speakers and export PNG or GIF free.',
  path: '/thought-bubble-generator/',
})

const crossLinks = [
  {
    href: '/',
    title: 'Speech Bubble Meme Generator',
    description: 'Create dialogue memes with Classic, Thought, Manga, and Cutout bubbles.',
  },
  {
    href: '/manga-speech-bubble-generator/',
    title: 'Manga Speech Bubble Generator',
    description: 'Sharp anime/manga frames and dramatic shout bursts for comic panels.',
  },
  {
    href: '/comic-speech-bubble-maker/',
    title: 'Comic Speech Bubble Maker',
    description: 'Combine shout, whisper, and multi-character comic dialogue bubbles.',
  },
  {
    href: '/transparent-speech-bubble-png/',
    title: 'Transparent Speech Bubble PNG',
    description: 'Download transparent background thought or speech bubble PNG stickers.',
  },
  {
    href: '/speech-bubble-gif-maker/',
    title: 'Speech Bubble GIF Maker',
    description: 'Put editable thinking or speech bubbles on animated multi-frame GIFs.',
  },
  {
    href: '/discord-speech-bubble-maker/',
    title: 'Discord Speech Bubble Maker',
    description: 'Make transparent edge cutouts and Discord Favorites reaction GIFs.',
  },
]

const faqs = [
  {
    question: 'How do I point the thought bubble dots toward a character?',
    answer:
      'Click the thought cloud to reveal the blue handle at the tip of the three trailing dots, then drag it 360 degrees toward the person or pet thinking.',
  },
  {
    question: 'Can I make a transparent thought bubble PNG without a background photo?',
    answer:
      'Yes. Click Transparent BG beneath the canvas to clear the photo and export a crisp alpha-transparent thought cloud PNG cropped to your bubble.',
  },
  {
    question: 'Can I combine a thought bubble with regular speech bubbles?',
    answer:
      'Yes. Click + Add Bubble to place up to 4 independent thought, speech, whisper, or shout bubbles on the same image.',
  },
  {
    question: 'Is this thought bubble generator free and watermark-free?',
    answer:
      'Yes. All exports (PNG, Clipboard Copy, and GIF) are completely free with no watermark and no sign-up required.',
  },
]

export default function ThoughtBubbleGeneratorPage() {
  return (
    <ToolLandingPage
      pageUrl="https://speechmeme.org/thought-bubble-generator/"
      h1="Thought Bubble Generator"
      subtitle="Add fluffy cloud thinking bubbles with 3-dot trails to photos, pets, or transparent PNGs — free, editable, and watermark-free."
      preset={PAGE_PRESETS['thought-bubble-generator']}
      appName="SpeechMeme Thought Bubble Generator"
      appDescription="Free online thought bubble generator with editable inline text, 360-degree trailing dots, and transparent PNG or GIF export."
      crossLinks={crossLinks}
      steps={[
        {
          title: 'Upload, Paste, or Clear Background',
          description:
            'Drop in a pet photo or meme, paste with Ctrl+V, or click Transparent BG for a standalone thinking cloud sticker.',
        },
        {
          title: 'Write Thoughts & Aim the 3-Dot Trail',
          description:
            'Double-click inside the cloud to type, pick Comic or Clean font, and drag the blue dot 360° toward the thinker.',
        },
        {
          title: 'Export Crisp PNG or GIF',
          description:
            'Download a 2x watermark-free PNG, copy straight to clipboard on desktop, or export as a Discord-ready GIF.',
        },
      ]}
      articleSections={[
        {
          heading: 'Express inner monologues with authentic cloud thought bubbles',
          paragraphs: [
            'Thought bubbles tell a completely different joke than spoken dialogue—capturing what a cat, coworker, or movie character is secretly thinking. SpeechMeme renders multi-lobe vector cloud outlines with three proportional trailing dots that automatically follow your drag handle in any direction.',
            'Need a blank thinking bubble overlay for slides, YouTube thumbnails, or video edits? Clear the text or switch to Transparent BG and download an alpha-transparent PNG in one click.',
          ],
        },
      ]}
      faqs={faqs}
    />
  )
}
