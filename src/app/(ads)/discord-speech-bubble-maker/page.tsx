import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Discord Speech Bubble Maker — Animated & Favorite GIF',
  description:
    'Make Discord speech bubble memes with transparent top cutouts and animated GIF support. Export star-ready Discord Favorite GIFs in 1 click. Free.',
  path: '/discord-speech-bubble-maker/',
})

const discordCrossLinks = [
  {
    href: '/speech-bubble-gif-maker/',
    title: 'Speech Bubble GIF Maker',
    description: 'Upload multi-frame animated GIFs and add editable speech bubbles or cutouts.',
  },
  {
    href: '/',
    title: 'Speech Bubble Meme Generator',
    description: 'Full studio with editable text bubbles, thought clouds, manga frames, and cutouts.',
  },
  {
    href: '/transparent-speech-bubble-png/',
    title: 'Transparent Speech Bubble PNG',
    description: 'Export blank or custom-text transparent PNG speech bubble stickers.',
  },
  {
    href: '/add-speech-bubble-to-image/',
    title: 'Add Speech Bubble to Photo',
    description: 'Add multi-person dialogue bubbles to photos, pets, and reaction faces.',
  },
  {
    href: '/thought-bubble-generator/',
    title: 'Thought Bubble Generator',
    description: 'Add cloud thinking bubbles with trailing dots to reaction memes.',
  },
  {
    href: '/templates/',
    title: 'Discord Reaction Templates',
    description: 'Remix popular reaction images and Discord chat jokes in one click.',
  },
]

const discordFaqs = [
  {
    question: 'How do transparent Discord speech bubble cutouts work?',
    answer:
      'In Discord Cutout mode, SpeechMeme erases the top or bottom speech bubble shape into a real alpha-transparent cutout so the dark or light Discord chat background shows cleanly behind the tail.',
  },
  {
    question: 'Should I export PNG or GIF for Discord favorites?',
    answer:
      'Use Discord GIF when you want to star and save the reaction meme inside your Discord GIF Favorites picker, or export transparent PNG for crisp one-off image drops and stickers.',
  },
  {
    question: 'Can I preview how the meme looks in Discord dark mode?',
    answer:
      'Yes. Toggle Discord Preview in the top toolbar to see your transparent cutout or bubble meme inside a realistic Discord dark-theme chat frame before exporting.',
  },
  {
    question: 'Can I also add text bubbles on top of a Discord cutout?',
    answer:
      'Yes. Switch to the Bubbles & Text tab anytime without losing your image to layer editable dialogue text, thought clouds, or captions.',
  },
  {
    question: 'Does Discord Cutout support animated multi-frame GIFs?',
    answer:
      'Yes! Upload an animated GIF and SpeechMeme preserves animation frames while applying your transparent cutout and bubbles, automatically staying under Discord 10MB limits.',
  },
]

export default function DiscordSpeechBubbleMakerPage() {
  return (
    <ToolLandingPage
      pageUrl="https://speechmeme.org/discord-speech-bubble-maker/"
      h1="Discord Speech Bubble Maker"
      subtitle="Punch transparent top/bottom speech cutouts or add text bubbles, preview in Discord dark mode, and export GIF or PNG."
      preset={PAGE_PRESETS['discord-speech-bubble-maker']}
      appName="SpeechMeme Discord Speech Bubble Maker"
      appDescription="Create Discord speech bubble memes with real transparent edge cutouts, dark mode preview, and instant GIF or PNG export."
      crossLinks={discordCrossLinks}
      steps={[
        {
          title: 'Upload or Ctrl+V Any Reaction Image',
          description:
            'Paste a screenshot, reaction photo, or cat meme directly into the studio with zero server uploads.',
        },
        {
          title: 'Customize Cutout Tail & Preview',
          description:
            'Choose Cut-out (transparent) or Classic white, Top/Bottom/Both edges, Left/Center/Right tail, and Rounded/Boxy style.',
        },
        {
          title: 'Export Discord GIF or Copy PNG',
          description:
            'Click Export Discord GIF for star-ready Discord chat favorites, or Copy PNG to paste directly into any channel.',
        },
      ]}
      articleSections={[
        {
          heading: 'Built for Discord speech bubble replies and Favorites',
          paragraphs: [
            'Discord speech bubble memes work because the transparent cutout aligns right underneath the message above yours. SpeechMeme includes dedicated Cut-out rendering that removes pixels into true alpha transparency rather than painting an opaque gray or white bar.',
            'You can toggle between Rounded and Boxy edges, adjust cutout depth (Slim, Normal, Big), flip tail alignment between Left, Center, and Right, and verify the exact framing inside Discord Preview before downloading.',
          ],
        },
      ]}
      faqs={discordFaqs}
    />
  )
}
