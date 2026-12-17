import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Speech Bubble GIF Maker — Add Bubbles to Animated GIFs',
  description:
    'Add editable speech bubbles, text, or Discord transparent cutouts to multi-frame animated GIFs in your browser. Free, under 10MB, no watermark.',
  path: '/speech-bubble-gif-maker/',
})

const crossLinks = [
  {
    href: '/discord-speech-bubble-maker/',
    title: 'Discord Speech Bubble Maker',
    description: 'Create transparent edge cutouts and Discord Favorites reaction GIFs.',
  },
  {
    href: '/',
    title: 'Speech Bubble Meme Generator',
    description: 'Create still or animated speech, thought, and manga bubble memes.',
  },
  {
    href: '/thought-bubble-generator/',
    title: 'Thought Bubble Generator',
    description: 'Add animated or static cloud thinking bubbles to pets and reactions.',
  },
  {
    href: '/manga-speech-bubble-generator/',
    title: 'Manga Speech Bubble Generator',
    description: 'Add sharp manga dialogue frames or shout bursts to anime GIFs.',
  },
  {
    href: '/comic-speech-bubble-maker/',
    title: 'Comic Speech Bubble Maker',
    description: 'Layer comic dialogue and shout effects on photos or GIFs.',
  },
  {
    href: '/transparent-speech-bubble-png/',
    title: 'Transparent Speech Bubble PNG',
    description: 'Export crisp standalone transparent speech bubble stickers.',
  },
]

const faqs = [
  {
    question: 'Does SpeechMeme preserve multi-frame GIF animation?',
    answer:
      'Yes! Upload any animated GIF (up to 15MB) and SpeechMeme decodes every frame locally, composites your editable speech bubbles or Discord cutouts onto every frame, and exports a smooth looping animated GIF.',
  },
  {
    question: 'Will my exported GIF work in Discord Favorites under the 10MB limit?',
    answer:
      'Yes. SpeechMeme automatically optimizes animated GIFs to ≤ 480px wide, ≤ 15fps, and ≤ 60 frames (preserving total loop duration) so your export renders quickly and stays comfortably under Discord size limits.',
  },
  {
    question: 'Can I add a transparent Discord Cutout on top of an animated GIF?',
    answer:
      'Yes. Switch to the Discord Cutout tab while your animated GIF is loaded to punch a real alpha-transparent top or bottom cutout across every frame of the animation.',
  },
  {
    question: 'Are uploaded GIFs sent to a server for rendering?',
    answer:
      'No. All GIF decoding, frame compositing, and re-encoding run 100% locally inside your browser.',
  },
]

export default function SpeechBubbleGifMakerPage() {
  return (
    <ToolLandingPage
      pageUrl="https://speechmeme.org/speech-bubble-gif-maker/"
      h1="Speech Bubble GIF Maker"
      subtitle="Add editable speech bubbles or transparent Discord cutouts to animated multi-frame GIFs — 100% in-browser, free, no watermark."
      preset={PAGE_PRESETS['speech-bubble-gif-maker']}
      appName="SpeechMeme Speech Bubble GIF Maker"
      appDescription="Add editable speech bubbles, text, and transparent Discord cutouts to animated multi-frame GIFs directly in your browser."
      crossLinks={crossLinks}
      steps={[
        {
          title: 'Upload an Animated GIF (or Try the Demo)',
          description:
            'Drop any animated GIF up to 15MB or edit the preloaded nodding cat GIF right away with live playback.',
        },
        {
          title: 'Add Bubbles, Text, or Discord Cutout',
          description:
            'Pause or play frames while positioning editable speech bubbles, aiming 360° tails, or switching to Discord Cutout mode.',
        },
        {
          title: 'Export Optimized Animated GIF',
          description:
            'Click Export Discord GIF to encode all frames locally into a looping GIF ready for Discord, Reddit, and X.',
        },
      ]}
      articleSections={[
        {
          heading: 'True multi-frame animated GIF editing without server uploads',
          paragraphs: [
            'Adding speech bubbles to an animated GIF usually requires heavyweight video software or slow cloud converters that stamp a watermark on your meme. SpeechMeme decodes and re-encodes every frame directly in your browser so your GIF loops smoothly with crisp vector text.',
            'Built-in frame-rate and width optimization (≤ 480px, ≤ 15fps) ensures fast 2-second rendering and keeps file sizes lean for Discord GIF Favorites and group chats.',
          ],
        },
      ]}
      faqs={faqs}
    />
  )
}
