import type { Metadata } from 'next'
import Link from 'next/link'
import { compactFaqItems } from '@/lib/content/siteFaq'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Transparent Speech Bubble PNG - Overlay Export',
  description:
    'Create transparent speech bubble PNG overlays online. Export no watermark PNG with private in-browser editing, or a Discord-friendly static GIF. 15 bubble styles, 5 text presets, max 2 bubbles.',
  path: '/transparent-speech-bubble-png/',
})

export default function TransparentSpeechBubblePngPage() {
  const trustChips = [
    'Transparent PNG',
    'No watermark',
    'Private in-browser',
    '15 bubble styles',
    '5 text presets',
    'Max 2 bubbles',
  ]

  const faqItems = compactFaqItems.map((faq, index) =>
    index === 0
      ? {
          ...faq,
          answer:
            'Yes. SpeechMeme exports transparent PNG images with no watermark. You can upload an image, add speech bubbles and captions, and download a clean PNG without creating an account.',
        }
      : faq
  )

  return (
    <div className="container-site py-16 space-y-14">
      <header className="max-w-4xl space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text">Transparent Speech Bubble PNG</h1>
        <p className="text-lg text-gray-text leading-relaxed">
          Create transparent speech bubble overlays and export clean PNGs for stickers, memes, and layered designs.
        </p>
        <div className="flex flex-wrap gap-3">
          {trustChips.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
            >
              {chip}
            </span>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/editor?src=transparent-png" className="btn-primary">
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
            <p className="text-gray-text">Upload a JPG/PNG/WEBP and start editing instantly.</p>
          </article>
          <article className="card-primary h-full">
            <p className="text-sm font-semibold text-primary mb-2">Step 2</p>
            <h3 className="text-xl font-semibold mb-2">Add a Speech Bubble Overlay</h3>
            <p className="text-gray-text">Pick a style and add a caption for a clean overlay look.</p>
          </article>
          <article className="card-primary h-full">
            <p className="text-sm font-semibold text-primary mb-2">Step 3</p>
            <h3 className="text-xl font-semibold mb-2">Export Transparent PNG</h3>
            <p className="text-gray-text">
              Download a transparent PNG for easy layering, or export a Discord-friendly static GIF when you need reuse in chat apps.
            </p>
          </article>
        </div>
      </section>

      <section className="card-primary space-y-5 max-w-4xl">
        <h2 className="text-2xl font-bold text-light-text">Transparent PNG speech bubbles for overlays and stickers</h2>
        <p className="text-gray-text leading-relaxed">
          If you need a transparent speech bubble PNG for overlays, stickers, or layered designs, SpeechMeme keeps it
          simple. Upload an image, add a speech bubble and caption, and export a clean PNG that works well on top of
          other backgrounds. This is useful for creators making sticker-like dialogue, comic overlays, or quick meme
          edits where a transparent look matters. The output is easy to reuse in social graphics, slide decks, and
          simple mockups when you need speech bubbles that blend into existing scenes. Instead of building assets from
          scratch, you can generate transparent dialogue elements in minutes and move directly into publishing.
        </p>
        <p className="text-gray-text leading-relaxed">
          SpeechMeme focuses on clean output: exports have no watermark, and editing is private in-browser. Your image
          is processed locally in your browser and is not uploaded to our servers. On desktop browsers, you can copy the
          exported PNG to your clipboard for quick paste into design tools, documents, or chat apps, handy when you are
          building layered compositions. This clipboard flow is especially useful for fast iteration in collaborative
          environments where you need to compare variants side by side. You keep control over your files while still
          getting a workflow that feels close to native editing for simple transparent overlay tasks.
        </p>
        <p className="text-gray-text leading-relaxed">
          You get 15 bubble styles and 5 text presets to match different dialogue aesthetics. The current version
          supports up to 2 speech bubbles per image. Export supports PNG plus Discord-friendly static GIF, and custom
          output sizes/HD scaling aren&apos;t available right now. For creators who want transparent bubble overlays
          without watermark restrictions, SpeechMeme provides a fast, browser-based workflow. The tool is optimized for
          static image creation where clean edges and predictable PNG output are more important than advanced animation
          pipelines. If you want transparent speech bubbles you can export quickly and layer anywhere, this page is built
          for exactly that use case. It is a practical option when your design stack needs fast, reusable transparent
          dialogue assets.
        </p>

        <div className="space-y-4 pt-2">
          <h3 className="text-xl font-semibold text-light-text">Related tools and use cases</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link href="/editor" className="card-primary hover:border-primary/40 transition-colors">
              Speech Bubble Editor
            </Link>
            <Link href="/examples" className="card-primary hover:border-primary/40 transition-colors">
              Examples gallery
            </Link>
            <Link href="/add-speech-bubble-to-image" className="card-primary hover:border-primary/40 transition-colors">
              Add speech bubble to image
            </Link>
            <Link href="/no-watermark-speech-bubble" className="card-primary hover:border-primary/40 transition-colors">
              No watermark speech bubble editor
            </Link>
            <Link href="/speech-bubble-generator" className="card-primary hover:border-primary/40 transition-colors">
              Speech bubble generator overview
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
          {faqItems.map((faq) => (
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
