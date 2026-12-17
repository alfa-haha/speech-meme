import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Speech Bubble Meme Generator — Free Text, PNG & GIF',
  description:
    'Add editable speech, thought & manga bubbles to any photo or meme. Multi-bubble dialogue, Discord cutouts, 1-click copy. Free, no signup, no watermark.',
  path: '/',
})

const homeFaqs = [
  {
    question: 'Is SpeechMeme really free and watermark-free?',
    answer:
      'Yes, completely free! There are no hidden fees, no login walls, and zero watermarks on PNG or GIF exports.',
  },
  {
    question: 'Can I type custom text and move bubble tails freely?',
    answer:
      'Yes. Double-click any speech bubble to type inline, drag the bubble anywhere on the canvas, and drag the blue tail handle 360 degrees to point at any speaker.',
  },
  {
    question: 'Can I add multiple speech bubbles for dialogue memes?',
    answer:
      'Yes. Click + Add Bubble to add up to 4 independent speech, thought, shout, manga, or chat bubbles on the same image.',
  },
  {
    question: 'Can I use this for commercial purposes?',
    answer:
      'Commercial use depends on the rights you hold. You are responsible for ensuring you have the necessary rights to uploaded images, text, and any third-party characters, brands, or other materials.',
  },
  {
    question: 'Is my data safe?',
    answer:
      'Your uploaded images and speech-bubble text are processed locally in your browser and are not uploaded to or stored on SpeechMeme servers. Analytics, advertising, cookies, and similar identifiers may still be processed as described in our Privacy Policy.',
  },
  {
    question: 'What export formats are supported?',
    answer:
      'Export crisp 2x transparent PNGs (including standalone blank speech bubble stickers), copy PNG directly to your clipboard on desktop, or export single-frame and multi-frame animated Discord GIFs.',
  },
]

const crossLinks = [
  {
    href: '/thought-bubble-generator/',
    title: 'Thought Bubble Generator',
    description: 'Add fluffy cloud thinking bubbles with 3-dot trails to photos or transparent PNGs.',
  },
  {
    href: '/manga-speech-bubble-generator/',
    title: 'Manga Speech Bubble Generator',
    description: 'Create sharp manga dialogue panels and spiky anime shout bursts.',
  },
  {
    href: '/speech-bubble-gif-maker/',
    title: 'Speech Bubble GIF Maker',
    description: 'Add editable bubbles and transparent cutouts onto animated multi-frame GIFs.',
  },
  {
    href: '/text-bubble-generator/',
    title: 'Text Bubble Generator',
    description: 'Style fonts, stroke weights, and color themes inside custom text bubbles.',
  },
  {
    href: '/comic-speech-bubble-maker/',
    title: 'Comic Speech Bubble Maker',
    description: 'Pair spiky shout bursts, dashed whispers, and multi-character comic dialogue.',
  },
  {
    href: '/discord-speech-bubble-maker/',
    title: 'Discord Speech Bubble Maker',
    description: 'Create transparent top cutouts and favorite-ready Discord GIF reaction memes.',
  },
  {
    href: '/add-speech-bubble-to-image/',
    title: 'Add Speech Bubble to Photo',
    description: 'Upload photos or screenshots and add multi-character dialogue bubbles.',
  },
  {
    href: '/transparent-speech-bubble-png/',
    title: 'Transparent Speech Bubble PNG',
    description: 'Customize text and tail direction on a blank alpha canvas and export PNG stickers.',
  },
  {
    href: '/no-watermark-speech-bubble/',
    title: 'No Watermark Speech Bubble',
    description: 'Create clean, watermark-free speech bubble memes with instant browser export.',
  },
  {
    href: '/speech-bubble-generator/',
    title: 'Speech Bubble Generator',
    description: 'Explore Classic, Thought, Manga, Shout, Whisper, Chat, and Pixel bubble styles.',
  },
  {
    href: '/speech-bubble-png/',
    title: 'Transparent PNG Library (84+)',
    description: 'Download 84+ transparent speech bubble PNGs free or edit text and flip tails online.',
  },
  {
    href: '/templates/',
    title: 'Meme Examples & Templates',
    description: 'Remix ready-made Discord reaction, animated GIF, and two-person dialogue templates.',
  },
]

export default function HomePage() {
  return (
    <ToolLandingPage
      pageUrl="https://speechmeme.org/"
      h1="Speech Bubble Meme Generator"
      subtitle="Add editable speech, thought & manga bubbles to any photo — or switch to Discord Cutout mode. Free, private, no watermark."
      preset={PAGE_PRESETS.home}
      appName="SpeechMeme"
      appDescription="Free online speech bubble meme generator with editable inline text, 360-degree draggable tails, multi-bubble dialogue, Discord cutouts, and transparent PNG / GIF export."
      crossLinks={crossLinks}
      steps={[
        {
          title: 'Upload, Paste, or Pick a Preset',
          description:
            'Drag and drop an image, press Ctrl+V to paste directly from clipboard, or start immediately with a preset or blank transparent canvas.',
        },
        {
          title: 'Type Text & Drag Tails 360°',
          description:
            'Double-click any bubble to type, pick from 8 vector styles (Classic, Thought, Manga, Shout, Pixel), and drag the blue dot to point at speakers.',
        },
        {
          title: 'Export PNG, Copy, or Discord GIF',
          description:
            'Download a 2x watermark-free PNG, copy straight to clipboard on desktop, or export a Discord-ready GIF with optional transparent cutout edges.',
        },
      ]}
      articleSections={[
        {
          heading: 'Editable speech, thought, manga, and Discord cutout bubbles in one studio',
          paragraphs: [
            'Most meme tools either lock an empty speech bubble onto the top edge of an image or force you into clunky desktop software. SpeechMeme gives you both workflows in one instant studio: freely place up to 4 editable text bubbles anywhere on your canvas, or switch to Discord Cutout mode to punch clean transparent speech cutouts along the top or bottom edge.',
            'Because everything runs locally in your browser with parametric vector graphics, you can customize fonts, stroke weight, colors, and 360-degree tail angles with zero lag, zero sign-up walls, and zero watermarks.',
          ],
        },
      ]}
      faqs={homeFaqs}
    />
  )
}
