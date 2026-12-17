import type { Metadata } from 'next'
import Link from 'next/link'
import TemplatesGallery from '@/components/templates/TemplatesGallery'
import JsonLd from '@/components/seo/JsonLd'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Speech Bubble Meme Templates — Free Online Remix',
  description:
    'Remix 10 ready-made speech bubble meme templates in 1 click. Edit inline text, drag tails 360°, or switch to Discord Cutout mode — PNG & GIF.',
  path: '/templates/',
})

export default function TemplatesPage() {
  return (
    <div className="container-site py-12 space-y-12">
      <JsonLd
        id="ld-collection-templates"
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Speech Bubble Meme Templates',
          url: 'https://speechmeme.org/templates/',
          description:
            'Ready-to-remix speech bubble meme templates for Discord reactions, two-person dialogue, animated GIFs, and transparent PNG stickers.',
          inLanguage: 'en',
        }}
      />

      <header className="max-w-4xl space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold gradient-text">
          Speech Bubble Meme Templates
        </h1>
        <p className="text-base sm:text-lg text-gray-text leading-relaxed">
          Pick a reaction, two-person dialogue, animated GIF, or blank transparent template to open it directly in the studio and customize the punchline in seconds.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn-primary !min-h-0 !min-w-0 h-10 px-5 text-sm">
            Open Blank Studio
          </Link>
          <Link
            href="/speech-bubble-png/"
            className="btn-secondary !min-h-0 !min-w-0 h-10 px-5 text-sm"
          >
            Browse 84+ Transparent PNGs
          </Link>
        </div>
      </header>

      <TemplatesGallery />

      <section className="card-primary max-w-4xl space-y-4">
        <h2 className="text-2xl font-bold text-light-text">
          Remixable speech bubble templates for every format
        </h2>
        <p className="leading-relaxed text-gray-text">
          Every template opens directly inside SpeechMeme&apos;s browser-based studio with editable text, 360-degree draggable tails, and up to 4 bubbles per image. Swap between Classic, Thought, Manga, Shout, Whisper, Chat, and Pixel styles without starting from scratch.
        </p>
        <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3">
          <Link href="/discord-speech-bubble-maker/" className="card-primary hover:border-primary/40 transition-colors">
            Discord Speech Bubble Maker
          </Link>
          <Link href="/speech-bubble-gif-maker/" className="card-primary hover:border-primary/40 transition-colors">
            Speech Bubble GIF Maker
          </Link>
          <Link href="/thought-bubble-generator/" className="card-primary hover:border-primary/40 transition-colors">
            Thought Bubble Generator
          </Link>
        </div>
      </section>
    </div>
  )
}
