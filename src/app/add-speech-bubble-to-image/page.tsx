import type { Metadata } from 'next'
import Link from 'next/link'
import { compactFaqItems } from '@/lib/content/siteFaq'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Add Speech Bubble to Image Online - No Watermark',
  description:
    'Add a speech bubble to any image online in seconds. Export transparent PNG with no watermark, or a Discord-friendly static GIF. Private in-browser editing, 15 bubble styles, 5 text presets, max 2 bubbles.',
  path: '/add-speech-bubble-to-image/',
})

export default function AddSpeechBubbleToImagePage() {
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
            'Yes. You can add speech bubbles to images for free and export transparent PNG with no watermark. You can upload an image, add speech bubbles and captions, and download a clean PNG without creating an account.',
        }
      : faq
  )

  return (
    <div className="container-site py-16 space-y-14">
      <header className="max-w-4xl space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text">Add Speech Bubble to Image</h1>
        <p className="text-lg text-gray-text leading-relaxed">
          Upload a photo, add speech bubbles and captions, then export a clean PNG in seconds.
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
          <Link href="/editor?src=add-to-image" className="btn-primary">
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
            <p className="text-gray-text">Drop in a JPG, PNG, or WEBP to start editing.</p>
          </article>
          <article className="card-primary h-full">
            <p className="text-sm font-semibold text-primary mb-2">Step 2</p>
            <h3 className="text-xl font-semibold mb-2">Add Speech Bubble Text</h3>
            <p className="text-gray-text">
              Choose a bubble style, type your caption, and place it in seconds.
            </p>
          </article>
          <article className="card-primary h-full">
            <p className="text-sm font-semibold text-primary mb-2">Step 3</p>
            <h3 className="text-xl font-semibold mb-2">Export Transparent PNG</h3>
            <p className="text-gray-text">
              Download a clean PNG ready for sharing, or export a Discord-friendly static GIF for quick Discord reuse.
            </p>
          </article>
        </div>
      </section>

      <section className="card-primary space-y-5 max-w-4xl">
        <h2 className="text-2xl font-bold text-light-text">Add speech bubbles to any image - fast and clean</h2>
        <p className="text-gray-text leading-relaxed">
          Need to add a speech bubble to an image without installing software? SpeechMeme is a lightweight online
          editor for turning any photo into a dialogue-style meme. Upload a JPG, JPEG, PNG, or WEBP, pick a bubble
          style, type a short caption, and export a clean PNG. It&apos;s designed for quick edits, perfect for reaction
          images, chat screenshots, and simple comic-style overlays. The interface is intentionally minimal, so you can
          focus on the message, not on learning complicated design controls. If your goal is to add speech bubble text
          to a photo quickly, this workflow removes extra clicks and gets you from raw image to finished output fast.
        </p>
        <p className="text-gray-text leading-relaxed">
          SpeechMeme is built for clean sharing: exports have no watermark, and editing is private in-browser. Your
          image is processed locally in your browser and is not uploaded to our servers. On desktop browsers, you can
          also copy the exported PNG to your clipboard, making it easy to paste into chat apps, documents, or design
          tools without extra steps. This is helpful for creators who move between messaging apps, docs, and lightweight
          visual workflows all day. Because editing stays in your browser session, you can iterate quickly without
          waiting for uploads or account steps before each adjustment.
        </p>
        <p className="text-gray-text leading-relaxed">
          This editor includes 15 bubble styles and 5 text presets to match different dialogue looks. You can add up
          to 2 speech bubbles per image in the current version. Export supports PNG plus Discord-friendly static GIF,
          and custom output sizes/HD scaling aren&apos;t available at the moment. If you want a fast way to add speech
          bubbles to photos with transparent background support, SpeechMeme keeps the workflow simple: upload -&gt; edit
          -&gt; export. These limits are intentional for speed and clarity, especially when making static meme images for
          social posts, comments, and quick community updates. For most day-to-day dialogue edits, the tool gives you
          enough style range while keeping the output predictable and clean. It works especially well when speed and
          clean output matter more than advanced composition controls.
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
            <Link href="/transparent-speech-bubble-png" className="card-primary hover:border-primary/40 transition-colors">
              Transparent speech bubble PNG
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
