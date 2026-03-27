import type { Metadata } from 'next'
import Link from 'next/link'
import { compactFaqItems } from '@/lib/content/siteFaq'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'No Watermark Speech Bubble Editor - Free PNG Export',
  description:
    'Create speech bubble memes with no watermark. Export transparent PNG with private in-browser editing, or a Discord-friendly static GIF. 15 bubble styles, 5 text presets, max 2 bubbles.',
  path: '/no-watermark-speech-bubble/',
})

export default function NoWatermarkSpeechBubblePage() {
  const trustChips = [
    'No watermark',
    'Transparent PNG',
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
        <h1 className="text-4xl md:text-5xl font-bold gradient-text">No Watermark Speech Bubble</h1>
        <p className="text-lg text-gray-text leading-relaxed">
          Create speech bubble memes and export clean PNGs with no watermark - fast, private, and ready to share.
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
          <Link href="/editor?src=no-watermark" className="btn-primary">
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
            <p className="text-gray-text">Drop in a JPG/PNG/WEBP and start editing.</p>
          </article>
          <article className="card-primary h-full">
            <p className="text-sm font-semibold text-primary mb-2">Step 2</p>
            <h3 className="text-xl font-semibold mb-2">Add Speech Bubble Text</h3>
            <p className="text-gray-text">Choose a style and add a caption, no account required.</p>
          </article>
          <article className="card-primary h-full">
            <p className="text-sm font-semibold text-primary mb-2">Step 3</p>
            <h3 className="text-xl font-semibold mb-2">Export Clean PNG (No Watermark)</h3>
            <p className="text-gray-text">
              Download a clean PNG ready for sharing, or export a Discord-friendly static GIF for chat reuse.
            </p>
          </article>
        </div>
      </section>

      <section className="card-primary space-y-5 max-w-4xl">
        <h2 className="text-2xl font-bold text-light-text">No-watermark speech bubbles you can share anywhere</h2>
        <p className="text-gray-text leading-relaxed">
          Looking for a no watermark speech bubble editor for memes and dialogue images? SpeechMeme helps you create
          clean results without watermark restrictions. Upload a JPG, JPEG, PNG, or WEBP, add a speech bubble and short
          caption, and export a ready-to-share PNG. It is ideal when you want quick meme dialogue, reaction captions, or
          comic-style speech without extra branding on the output. The no-watermark promise is simple: your final image
          is yours to post, send, or repurpose without platform-style overlays from the editor. That makes it practical
          for creators who need clean assets for communities, clients, or personal projects.
        </p>
        <p className="text-gray-text leading-relaxed">
          SpeechMeme keeps editing simple and privacy-friendly. It uses private in-browser editing, which means your
          image is processed locally and not uploaded to our servers. You can export a transparent PNG when you want an
          overlay look, and on desktop browsers you can also copy the exported PNG to your clipboard for quick paste
          into chats and tools. This browser-first flow helps when you need quick revisions without waiting on remote
          processing. You can test alternate lines, swap tone, and publish the best version faster while keeping source
          images in your own local environment.
        </p>
        <p className="text-gray-text leading-relaxed">
          The editor includes 15 bubble styles and 5 text presets for different meme and dialogue aesthetics. You can
          add up to 2 speech bubbles per image in the current version. Export supports PNG plus Discord-friendly static
          GIF, and custom output sizes/HD scaling are not available at the moment. If you need a fast, watermark-free
          speech bubble workflow for static images, SpeechMeme is designed to get you from upload to export with minimal
          friction. It is intentionally focused on clarity and output consistency rather than feature sprawl, so you can
          complete common meme and dialogue tasks with fewer decisions. For static image creators, that usually means
          less time editing and more time posting. The result is a straightforward no-watermark workflow you can rely on
          for everyday meme and content production.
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
            <Link href="/transparent-speech-bubble-png" className="card-primary hover:border-primary/40 transition-colors">
              Transparent speech bubble PNG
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
