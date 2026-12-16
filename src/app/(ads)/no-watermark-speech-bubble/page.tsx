import type { Metadata } from 'next'
import Link from 'next/link'
import { compactFaqItems } from '@/lib/content/siteFaq'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'No Watermark Speech Bubble Maker — Free Online Editor',
  description:
    'Create speech bubble memes with no watermark. Export as transparent PNG or static GIF with private in-browser editing. 15 bubble styles, 5 text presets, and up to 2 bubbles.',
  path: '/no-watermark-speech-bubble/',
})

export default function NoWatermarkSpeechBubblePage() {
  const trustChips = [
    'No watermark',
    'Transparent PNG',
    'Static GIF',
    'Private in-browser',
    '15 bubble styles',
    'Up to 2 bubbles',
  ]

  const faqItems = compactFaqItems.map((faq, index) =>
    index === 0
      ? {
          ...faq,
          answer:
            'Yes. SpeechMeme exports both transparent PNG and static GIF with no watermark. Upload an image, add your speech bubbles, and download the result without creating an account.',
        }
      : faq
  )

  return (
    <div className="container-site py-16 space-y-14">
      <header className="max-w-4xl space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text">No Watermark Speech Bubble</h1>
        <p className="text-lg text-gray-text leading-relaxed">
          Create speech bubble memes and export as PNG or static GIF with no watermark - fast, private, and ready to share.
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
          <Link href="/editor/?src=no-watermark" className="btn-primary">
            Open Editor
          </Link>
          <Link href="/examples/" className="btn-secondary">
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
            <h3 className="text-xl font-semibold mb-2">Export PNG or Static GIF</h3>
            <p className="text-gray-text">
              Download a clean PNG for overlays and reuse, or export a static GIF when you want something easy to save and reuse in Discord.
            </p>
          </article>
        </div>
      </section>

      <section className="card-primary space-y-5 max-w-4xl">
        <h2 className="text-2xl font-bold text-light-text">No-watermark speech bubbles you can share anywhere</h2>
        <p className="text-gray-text leading-relaxed">
          Looking for a no watermark speech bubble editor for memes and dialogue images? SpeechMeme helps you create
          clean results without watermark restrictions. Upload a JPG, JPEG, PNG, or WEBP, add a speech bubble and short
          caption, and export as PNG or static GIF. It is ideal when you want quick meme dialogue, reaction captions, or
          comic-style speech without extra branding on the output. The no-watermark promise is simple: your final image
          is yours to post, send, or repurpose without platform-style overlays from the editor.
        </p>
        <p className="text-gray-text leading-relaxed">
          SpeechMeme keeps editing simple and privacy-friendly. It uses private in-browser editing, which means your
          image is processed locally and not uploaded to our servers. PNG is best when you want clean quality,
          transparent overlays, and design reuse. Static GIF is better when you want something easy to save, favorite,
          and reuse in Discord chat. On desktop browsers, you can also copy the exported PNG to your clipboard for
          quick paste into chats and tools.
        </p>
        <p className="text-gray-text leading-relaxed">
          The editor includes 15 bubble styles and 5 text presets for different meme and dialogue aesthetics. You can
          add up to 2 speech bubbles per image in the current version. Static GIF export is single-frame only, and
          multi-frame animated GIF editing is not supported. Custom output sizes and HD scaling are not available at the
          moment. If you need a fast, watermark-free speech bubble workflow for static images, SpeechMeme is designed
          to get you from upload to export with minimal friction.
        </p>

        <div className="space-y-4 pt-2">
          <h3 className="text-xl font-semibold text-light-text">Related tools and use cases</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link href="/editor/" className="card-primary hover:border-primary/40 transition-colors">
              Speech Bubble Editor
            </Link>
            <Link href="/examples/" className="card-primary hover:border-primary/40 transition-colors">
              Examples gallery
            </Link>
            <Link href="/add-speech-bubble-to-image/" className="card-primary hover:border-primary/40 transition-colors">
              Add speech bubble to image
            </Link>
            <Link href="/transparent-speech-bubble-png/" className="card-primary hover:border-primary/40 transition-colors">
              Transparent speech bubble PNG
            </Link>
            <Link href="/speech-bubble-generator/" className="card-primary hover:border-primary/40 transition-colors">
              Speech bubble generator overview
            </Link>
            <Link href="/discord-speech-bubble-maker/" className="card-primary hover:border-primary/40 transition-colors">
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
