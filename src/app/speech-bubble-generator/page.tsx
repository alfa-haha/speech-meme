import type { Metadata } from 'next'
import Link from 'next/link'
import { compactFaqItems } from '@/lib/content/siteFaq'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Speech Bubble Generator - Transparent PNG, No Watermark',
  description:
    'Free speech bubble generator to add dialogue bubbles to any image online. Export transparent PNG with no watermark, or a Discord-friendly static GIF. Private in-browser editing, 15 styles, 5 text presets, max 2 bubbles.',
  path: '/speech-bubble-generator/',
})

export default function SpeechBubbleGeneratorPage() {
  return (
    <div className="container-site py-16 space-y-14">
      <header className="max-w-4xl space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text">
          Speech Bubble Generator
        </h1>
        <p className="text-lg text-gray-text leading-relaxed">
          Generate speech bubble memes online in minutes. Upload your image, add dialogue, and export a transparent PNG.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/editor" className="btn-primary">
            Open Editor
          </Link>
          <Link href="/examples" className="btn-secondary">
            View Examples
          </Link>
        </div>
      </header>

      <section className="space-y-5">
        <h2 className="text-2xl md:text-3xl font-bold text-light-text">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article className="card-primary h-full">
            <p className="text-sm font-semibold text-primary mb-2">Step 1</p>
            <h3 className="text-xl font-semibold mb-2">Upload Image</h3>
            <p className="text-gray-text">Drop in a JPG, PNG, or WEBP image to start editing.</p>
          </article>
          <article className="card-primary h-full">
            <p className="text-sm font-semibold text-primary mb-2">Step 2</p>
            <h3 className="text-xl font-semibold mb-2">Add Speech Bubble Text</h3>
            <p className="text-gray-text">
              Choose a bubble style, type your text, and position it in seconds.
            </p>
          </article>
          <article className="card-primary h-full">
            <p className="text-sm font-semibold text-primary mb-2">Step 3</p>
            <h3 className="text-xl font-semibold mb-2">Export Transparent PNG</h3>
            <p className="text-gray-text">
              Download your result as a clean PNG ready for sharing, or export a Discord-friendly static GIF when you need Discord reuse.
            </p>
          </article>
        </div>
      </section>

      <section className="card-primary space-y-5 max-w-4xl">
        <h2 className="text-2xl font-bold text-light-text">
          Why this speech bubble generator is fast for creators
        </h2>
        <p className="text-gray-text leading-relaxed">
          SpeechMeme is a free speech bubble generator for creating dialogue-style images in seconds. Upload a JPG,
          JPEG, PNG, or WEBP, choose a bubble style, add a short caption, and export a clean PNG. If you want to add a
          speech bubble to an image for memes, comics, reactions, or quick social posts, this generator keeps the
          workflow simple: upload -&gt; edit -&gt; export.
        </p>
        <p className="text-gray-text leading-relaxed">
          What makes SpeechMeme useful is that it&apos;s built for clean sharing. You can export a transparent PNG
          (great for overlays and sticker-like graphics), exports have no watermark, and editing is private in-browser.
          Your image is processed locally in your browser, so files are not uploaded to our server. On desktop browsers,
          you can also copy the exported PNG to your clipboard for quick paste into chats, documents, or design tools.
        </p>
        <p className="text-gray-text leading-relaxed">
          This version includes 15 bubble styles and 5 text presets, and you can add up to 2 speech bubbles per image.
          Export supports PNG plus Discord-friendly static GIF, and custom output sizes/HD scaling are not available at
          the moment. If you need a lightweight, watermark-free speech bubble generator for static images, especially
          with transparent background support, SpeechMeme is designed to help you create and share quickly.
        </p>

        <div className="space-y-4 pt-2">
          <h3 className="text-xl font-semibold text-light-text">Popular tools and use cases</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link href="/transparent-speech-bubble-png" className="card-primary hover:border-primary/40 transition-colors">
              Transparent speech bubbles (PNG overlays)
            </Link>
            <Link href="/no-watermark-speech-bubble" className="card-primary hover:border-primary/40 transition-colors">
              No watermark speech bubbles
            </Link>
            <Link href="/add-speech-bubble-to-image" className="card-primary hover:border-primary/40 transition-colors">
              Add speech bubble to photo
            </Link>
            <Link href="/examples" className="card-primary hover:border-primary/40 transition-colors">
              Examples gallery
            </Link>
            <Link href="/editor" className="card-primary hover:border-primary/40 transition-colors">
              Speech Bubble Editor
            </Link>
            <Link href="/discord-speech-bubble-maker" className="card-primary hover:border-primary/40 transition-colors">
              Discord speech bubble meme maker
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-5 max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-bold text-light-text">FAQ</h2>
        <div className="space-y-4">
          {compactFaqItems.map((faq) => (
            <article key={faq.question} className="card-primary">
              <h3 className="text-lg font-semibold text-primary mb-2">{faq.question}</h3>
              <p className="text-gray-text leading-relaxed">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
