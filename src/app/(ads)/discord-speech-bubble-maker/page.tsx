import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE_URL } from '@/lib/seo/pageMetadata'

const pagePath = '/discord-speech-bubble-maker/'
const socialImage = `${SITE_URL}/brand/android-chrome-512x512.png`

export const metadata: Metadata = {
  title: 'Discord Speech Bubble Maker | PNG + Static GIF Export | SpeechMeme',
  description:
    'Make Discord speech bubble memes and export as transparent PNG or static GIF for Discord saving, favorites, and quick chat reuse. No watermark, private in-browser. 15 styles, 5 text presets, up to 2 bubbles.',
  alternates: {
    canonical: pagePath,
  },
  openGraph: {
    title: 'Discord Speech Bubble Maker | PNG + Static GIF Export | SpeechMeme',
    description:
      'Make Discord speech bubble memes and export as transparent PNG or static GIF for Discord saving, favorites, and quick chat reuse. No watermark, private in-browser. 15 styles, 5 text presets, up to 2 bubbles.',
    url: `${SITE_URL}${pagePath}`,
    siteName: 'SpeechMeme',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: socialImage,
        width: 512,
        height: 512,
        alt: 'SpeechMeme Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Discord Speech Bubble Maker | PNG + Static GIF Export | SpeechMeme',
    description:
      'Make Discord speech bubble memes and export as transparent PNG or static GIF for Discord saving, favorites, and quick chat reuse. No watermark, private in-browser. 15 styles, 5 text presets, up to 2 bubbles.',
    images: [socialImage],
  },
}

export default function DiscordSpeechBubbleMakerPage() {
  const heroChips = [
    'Transparent PNG',
    'Static GIF for Discord',
    'No watermark',
    'Private in-browser',
    '15 bubble styles',
    'Up to 2 bubbles',
  ]

  const whyChips = ['Free', 'No watermark', 'Private', 'PNG + GIF export', 'Discord-ready']

  const exportTips = [
    {
      title: 'Use PNG',
      description: 'for clean quality, transparent overlays, and design reuse',
    },
    {
      title: 'Use static GIF',
      description: 'for Discord saving, favorites, and quick chat reuse',
    },
    {
      title: 'Keep text short',
      description: 'for the best reaction-style results',
    },
    {
      title: 'Use one or two bubbles',
      description: 'for the clearest Discord meme format',
    },
  ]

  const relatedLinks = [
    { href: '/editor', label: 'Speech Bubble Editor' },
    { href: '/examples', label: 'Examples Gallery' },
    { href: '/examples', label: 'Discord Reaction Meme Templates' },
    { href: '/transparent-speech-bubble-png', label: 'Transparent Speech Bubble PNG' },
    { href: '/add-speech-bubble-to-image', label: 'Add Speech Bubble to Image' },
    { href: '/no-watermark-speech-bubble', label: 'No Watermark Meme Maker' },
    { href: '/speech-bubble-generator', label: 'Discord Speech Bubble Generator' },
  ]

  const faqItems = [
    {
      question: 'Is this Discord speech bubble meme maker free and watermark-free?',
      answer:
        'Yes. SpeechMeme is free to use and exports both transparent PNG and static GIF without any watermark. Upload an image, add a speech bubble, and download your meme - no account or sign-up required.',
    },
    {
      question: 'Why export as GIF instead of PNG for Discord?',
      answer:
        'PNG is best when you want clean quality, transparent overlays, and design reuse. Static GIF works better when you want something easy to save, favorite, and reuse in Discord chat.',
    },
    {
      question: 'What is a "static GIF" and how is it different from an animated GIF?',
      answer:
        'A static GIF is a single-frame GIF - it looks like a regular image, with no animation. Multi-frame animated GIF editing is not supported.',
    },
    {
      question: 'Are my images uploaded to your servers?',
      answer:
        'No. SpeechMeme uses private in-browser editing. Your images are processed entirely on your device and are never sent to our servers.',
    },
    {
      question: 'How many bubble styles and text presets are available?',
      answer:
        'The editor includes 15 bubble styles and 5 text presets. You can add up to 2 speech bubbles per image. Export as transparent PNG or static GIF - both are watermark-free.',
    },
    {
      question: 'Can I copy the meme without saving the file?',
      answer:
        "Yes. On desktop browsers, you can copy the exported PNG directly to your clipboard and paste it into Discord instantly. For GIF export, you'll download the file first and then upload or reuse it in Discord normally.",
    },
  ]

  return (
    <div className="container-site py-16 space-y-14">
      <header className="max-w-4xl space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text">Discord Speech Bubble Meme Maker</h1>
        <p className="text-lg text-gray-text leading-relaxed">
          Turn any image into a Discord-ready speech bubble meme. Export as transparent PNG for clean quality - or as a
          static GIF for Discord saving, favorites, and quick chat reuse.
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
            <h3 className="text-xl font-semibold mb-2">Upload Your Image</h3>
            <p className="text-gray-text">Drop in any JPG, PNG, or WEBP to start - no account needed.</p>
          </article>
          <article className="card-primary h-full">
            <p className="text-sm font-semibold text-primary mb-2">Step 2</p>
            <h3 className="text-xl font-semibold mb-2">Add a Discord-Style Speech Bubble</h3>
            <p className="text-gray-text">
              Choose from 15 bubble styles, type a short caption, and position it in seconds.
            </p>
          </article>
          <article className="card-primary h-full">
            <p className="text-sm font-semibold text-primary mb-2">Step 3</p>
            <h3 className="text-xl font-semibold mb-2">Export PNG or Static GIF</h3>
            <p className="text-gray-text">
              Download a transparent PNG for overlays and stickers, or export a static GIF for Discord saving,
              favorites, and quick chat reuse.
            </p>
          </article>
        </div>
      </section>

      <section className="card-primary space-y-3 max-w-3xl">
        <h3 className="text-lg font-semibold text-light-text">Copy PNG (Desktop)</h3>
        <p className="text-gray-text">
          On desktop browsers, you can copy the exported PNG directly to your clipboard and paste it into Discord for
          fast one-off sharing.
        </p>
      </section>

      <section className="card-primary space-y-5">
        <h2 className="text-2xl font-bold text-light-text">Why Discord Users Choose SpeechMeme</h2>
        <p className="text-gray-text">
          Fast, clean speech bubble memes built for Discord chat. Export a transparent PNG for quality, or a static GIF
          when you want something easy to save, favorite, and reuse in Discord.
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
        <h2 className="text-2xl font-bold text-light-text">Why export a static GIF for Discord?</h2>
        <p className="text-gray-text leading-relaxed">
          For many Discord users, the goal is not long animation - it is quick reuse. A static GIF can be a practical
          format when you want a speech bubble meme that feels ready for Discord saving, favorites, and repeated
          posting in chat.
        </p>
        <p className="text-gray-text leading-relaxed">
          SpeechMeme keeps the workflow simple: upload an image, add bubbles and captions, then export either a
          transparent PNG or static GIF. PNG is still the best choice for image quality and transparency. Static GIF
          export is single-frame only, and it works best when your priority is quick Discord reuse.
        </p>
        <ul className="space-y-3">
          {exportTips.map((tip) => (
            <li key={tip.title} className="card-primary">
              <span className="font-semibold text-light-text">{tip.title}</span>
              <span className="text-gray-text"> {tip.description}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card-primary space-y-5 max-w-4xl">
        <h2 className="text-2xl font-bold text-light-text">
          Discord Speech Bubble GIF Meme Maker - PNG &amp; Static GIF Export
        </h2>
        <p className="text-gray-text leading-relaxed">
          SpeechMeme is a Discord speech bubble meme maker that lets you turn any image into a dialogue-style reaction
          in seconds. Upload a JPG, PNG, or WEBP, choose a bubble style, type a caption, and export a clean
          Discord-ready image. What makes it especially useful for Discord users: you can export your meme as a static
          GIF that works well for Discord saving, favorites, and quick chat reuse.
        </p>
        <p className="text-gray-text leading-relaxed">
          If you have ever made a great speech bubble meme and wished you could pull it up quickly again in chat, that
          is exactly the use case this export supports. Export your speech bubble meme as a static GIF, save it for
          reuse in Discord, and keep your best reaction formats ready when you need them. This makes SpeechMeme
          especially useful for users who want a personalized reaction library without dealing with animated GIF
          complexity.
        </p>
        <p className="text-gray-text leading-relaxed">
          The export options are simple and honest: transparent PNG for clean overlays, stickers, and high-quality
          sharing; static GIF for Discord reuse. No watermark on either format. Editing is fully private in-browser -
          your image is processed locally and never uploaded to our servers. On desktop, you can also copy the PNG
          directly to your clipboard for even faster pasting into Discord. The editor includes 15 bubble styles and 5
          text presets, and you can add up to 2 bubbles per image in the current version. Static GIF export is
          single-frame only, and multi-frame animated GIF editing is not supported.
        </p>
        <p className="text-gray-text leading-relaxed">
          If you&apos;re looking for a discord gif meme maker that keeps things lightweight - no sign-up, no complicated
          timeline editor, no watermark - SpeechMeme is built for exactly this workflow: upload -&gt; add speech bubble
          -&gt; export static GIF or PNG -&gt; reuse when the moment is right. Create your own Discord-ready reaction
          meme, keep your favorite formats handy, and drop them into chat in seconds.
        </p>
      </section>

      <section className="card-primary space-y-5 max-w-4xl">
        <h2 className="text-2xl font-bold text-light-text">Related Tools and Use Cases</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {relatedLinks.map((link) => (
            <Link key={`${link.href}-${link.label}`} href={link.href} className="card-primary hover:border-primary/40 transition-colors">
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-5 max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-bold text-light-text">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqItems.map((faq) => (
            <article key={faq.question} className="card-primary">
              <h3 className="text-lg font-semibold text-primary mb-2">{faq.question}</h3>
              <p className="text-gray-text leading-relaxed">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="card-primary space-y-5 max-w-4xl">
        <h2 className="text-2xl font-bold text-light-text">
          Make Discord reaction memes with speech bubbles, captions, and static GIF export
        </h2>
        <p className="text-gray-text leading-relaxed">
          SpeechMeme is a lightweight Discord speech bubble maker built for fast meme creation. If you want to turn an
          image into a reaction meme, short dialogue meme, or speech bubble reply, you can do it in a simple workflow:
          upload an image, add one or two bubbles, write a short caption, and export the final result.
        </p>
        <p className="text-gray-text leading-relaxed">
          For most creators, transparent PNG is still the best format for clean quality and transparency. But some
          Discord users also want a static GIF they can save, favorite, and reuse in chat. That is why SpeechMeme
          supports both a clean PNG workflow and static GIF export for Discord-style reuse
          scenarios.
        </p>
        <p className="text-gray-text leading-relaxed">
          This tool is especially useful for short reaction formats: shocked replies, quick agreement memes, sarcastic
          punchlines, and compact dialogue jokes. Instead of using a full design app, you can create a speech bubble
          meme in seconds and export it in the format that fits your use case best.
        </p>
        <p className="text-gray-text leading-relaxed">
          If you want inspiration before editing, you can browse examples and remix a Discord-style template. If you
          already know what you want to make, open the editor and start with your own image or a transparent canvas.
        </p>
      </section>
    </div>
  )
}
