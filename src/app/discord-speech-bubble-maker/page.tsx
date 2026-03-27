import type { Metadata } from 'next'
import Link from 'next/link'
import { compactFaqItems } from '@/lib/content/siteFaq'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Discord Speech Bubble Maker - Transparent PNG, No Watermark',
  description:
    'Make Discord-ready speech bubble images in seconds. Export transparent PNG with no watermark, or a Discord-friendly static GIF. Private in-browser editing, 15 bubble styles, 5 text presets, max 2 bubbles. Desktop copy supported.',
  path: '/discord-speech-bubble-maker/',
})

export default function DiscordSpeechBubbleMakerPage() {
  const heroChips = [
    'Transparent PNG',
    'No watermark',
    'Private in-browser',
    '15 bubble styles',
    '5 text presets',
    'Max 2 bubbles',
  ]

  const whyChips = ['Free', 'No watermark', 'Private', 'Transparent PNG']

  const faqItems = compactFaqItems.map((faq, index) =>
    index === 0
      ? {
          question: 'Is this Discord speech bubble maker free and watermark-free?',
          answer:
            'Yes. SpeechMeme is free to use and exports transparent PNG images with no watermark. You can upload an image, add speech bubbles and captions, and download a clean PNG without creating an account.',
        }
      : faq
  )

  return (
    <div className="container-site py-16 space-y-14">
      <header className="max-w-4xl space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text">Discord Speech Bubble Maker</h1>
        <p className="text-lg text-gray-text leading-relaxed">
          Add speech bubbles to any image and export a clean transparent PNG, perfect for Discord chats, stickers, and
          overlays.
        </p>
        <div className="flex flex-wrap gap-3">
          {heroChips.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
            >
              {chip}
            </span>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link href="/editor?src=discord" className="btn-primary">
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
            <p className="text-gray-text">Drop in a JPG, PNG, or WEBP image to start.</p>
          </article>
          <article className="card-primary h-full">
            <p className="text-sm font-semibold text-primary mb-2">Step 2</p>
            <h3 className="text-xl font-semibold mb-2">Add Discord-Style Dialogue</h3>
            <p className="text-gray-text">
              Pick a bubble style, type a short caption, and position it in seconds.
            </p>
          </article>
          <article className="card-primary h-full">
            <p className="text-sm font-semibold text-primary mb-2">Step 3</p>
            <h3 className="text-xl font-semibold mb-2">Export Transparent PNG</h3>
            <p className="text-gray-text">
              Download a clean PNG for Discord sharing, or export a Discord-friendly static GIF. On desktop, you can also copy
              the PNG to your clipboard.
            </p>
          </article>
        </div>
      </section>

      <section className="card-primary space-y-3 max-w-3xl">
        <h3 className="text-lg font-semibold text-light-text">Copy PNG (Desktop)</h3>
        <p className="text-gray-text">
          On desktop browsers, you can copy exported PNG directly to your clipboard and paste it into Discord for faster
          sharing.
        </p>
      </section>

      <section className="card-primary space-y-5">
        <h2 className="text-2xl font-bold text-light-text">Why Creators Use SpeechMeme</h2>
        <p className="text-gray-text">
          Fast Discord-ready speech bubbles with no watermark and private in-browser editing.
        </p>
        <div className="flex flex-wrap gap-3">
          {whyChips.map((chip) => (
            <span
              key={chip}
              className="inline-flex items-center rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
            >
              {chip}
            </span>
          ))}
        </div>
      </section>

      <section className="card-primary space-y-5 max-w-4xl">
        <h2 className="text-2xl font-bold text-light-text">
          Make Discord-ready speech bubble images (transparent PNG)
        </h2>
        <p className="text-gray-text leading-relaxed">
          SpeechMeme is a simple Discord speech bubble maker for turning any image into a dialogue-style reaction in
          seconds. Upload a JPG, JPEG, PNG, or WEBP, choose a bubble style, add a short caption, and export a clean PNG.
          It&apos;s ideal for Discord users who want quick conversation memes, chat-style screenshots, or sticker-like
          dialogue overlays without complicated tools.
        </p>
        <p className="text-gray-text leading-relaxed">
          Discord sharing is easiest when your image is clean and flexible. SpeechMeme supports transparent PNG export
          and adds no watermark, so your speech bubbles look good on different backgrounds. Editing is private
          in-browser: your image is processed locally and is not uploaded to our servers. On desktop browsers, you can
          also copy the exported PNG to your clipboard for fast paste into Discord or other apps.
        </p>
        <p className="text-gray-text leading-relaxed">
          The editor includes 15 bubble styles and 5 text presets for different dialogue aesthetics. You can add up to 2
          speech bubbles per image in the current version. Export supports PNG plus Discord-friendly static GIF, and
          custom output sizes/HD scaling are not available at the moment. If you want a fast, watermark-free way to
          create Discord-friendly speech bubble images with transparent background support, SpeechMeme keeps the workflow
          lightweight: upload -&gt; edit -&gt; export.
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
            <Link href="/speech-bubble-generator" className="card-primary hover:border-primary/40 transition-colors">
              Speech Bubble Generator
            </Link>
            <Link href="/add-speech-bubble-to-image" className="card-primary hover:border-primary/40 transition-colors">
              Add Speech Bubble to Image
            </Link>
            <Link href="/transparent-speech-bubble-png" className="card-primary hover:border-primary/40 transition-colors">
              Transparent Speech Bubble PNG
            </Link>
            <Link href="/no-watermark-speech-bubble" className="card-primary hover:border-primary/40 transition-colors">
              No Watermark Speech Bubble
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
