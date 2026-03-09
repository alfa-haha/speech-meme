import type { Metadata } from 'next'
import Link from 'next/link'
import ExamplesGallery from '@/components/examples/ExamplesGallery'

export const metadata: Metadata = {
  title: 'Speech Bubble Meme Examples',
  description:
    'Remix speech bubble meme examples in one click. Export transparent PNG with no watermark. Private in-browser editing, 15 styles, 5 text presets (PNG only).',
  alternates: { canonical: '/examples/' },
  openGraph: {
    title: 'Speech Bubble Meme Examples | SpeechMeme',
    description:
      'Remix speech bubble meme examples in one click. Export transparent PNG with no watermark. Private in-browser editing, 15 styles, 5 text presets (PNG only).',
    url: 'https://speechmeme.org/examples/',
  },
  twitter: {
    title: 'Speech Bubble Meme Examples | SpeechMeme',
    description:
      'Remix speech bubble meme examples in one click. Export transparent PNG with no watermark. Private in-browser editing, 15 styles, 5 text presets (PNG only).',
  },
}

export default function ExamplesPage() {
  return (
    <div className="container-site py-16 space-y-14">
      <header className="max-w-4xl space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text">Examples</h1>
        <p className="text-lg text-gray-text leading-relaxed">
          Start from a sample idea and remix it in one click - export a transparent PNG with no watermark.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/editor?src=examples" className="btn-primary">
            Open Editor
          </Link>
          <Link href="/discord-speech-bubble-maker" className="btn-secondary">
            View Discord Examples
          </Link>
        </div>
      </header>

      <ExamplesGallery />

      <section className="card-primary max-w-4xl space-y-5">
        <h2 className="text-2xl font-bold text-light-text md:text-3xl">Speech bubble meme examples and templates</h2>
        <p className="leading-relaxed text-gray-text">
          SpeechMeme Examples is a small gallery of speech bubble meme templates you can remix in one click. Each
          example is a ready-to-edit concept designed for quick dialogue memes, reaction images, and comic-style
          captions. Pick an idea, open it in the editor, and replace the text with your own line to create a shareable
          image in seconds.
        </p>
        <p className="leading-relaxed text-gray-text">
          All edits happen with private in-browser editing, so your images are processed locally and are not uploaded to
          our servers. Exports are transparent PNG when you need an overlay look, and the output is always no
          watermark. On desktop browsers, you can also copy the exported PNG to your clipboard for fast pasting into
          chats, documents, or design tools.
        </p>
        <p className="leading-relaxed text-gray-text">
          The current version includes 15 bubble styles and 5 text presets, and each image supports up to 2 speech
          bubbles. Export is PNG only, and GIF export is not supported yet. If you want to explore more tools, open the
          editor directly or browse topic pages focused on transparent PNG output and speech bubble generator workflows.
        </p>
        <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3">
          <Link href="/editor" className="card-primary hover:border-primary/40 transition-colors">
            Open the editor
          </Link>
          <Link href="/transparent-speech-bubble-png" className="card-primary hover:border-primary/40 transition-colors">
            Learn more about transparent PNG speech bubbles
          </Link>
          <Link href="/speech-bubble-generator" className="card-primary hover:border-primary/40 transition-colors">
            Speech bubble generator overview
          </Link>
        </div>
      </section>
    </div>
  )
}
