import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'About SpeechMeme — Free Speech Bubble Meme Maker',
  description:
    'SpeechMeme is a browser-local speech bubble studio for 8 vector styles, Discord cutouts, 2x transparent PNGs, and animated multi-frame GIF exports.',
  path: '/about/',
})

import Link from 'next/link'
import JsonLd from '@/components/seo/JsonLd'

export default function AboutPage() {
  return (
    <div className="container-site py-16">
      <JsonLd
        id="ld-breadcrumb-about"
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://speechmeme.org/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'About',
              item: 'https://speechmeme.org/about/',
            },
          ],
        }}
      />
      <div className="zine-card max-w-3xl mx-auto p-6 sm:p-10 space-y-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] inline-block pb-1 border-b-4 border-[var(--cta-lime)]">
            About SpeechMeme
          </h1>
        </div>
        <p className="text-[var(--text-secondary)] leading-relaxed">
          SpeechMeme is a lightweight speech bubble meme editor built for one focused job: helping
          you turn images and animated GIFs into fast, shareable speech-bubble memes with short
          captions and clean 2x PNG or GIF export.
        </p>
        <p className="text-[var(--text-secondary)] leading-relaxed">
          Instead of trying to be a full design tool, SpeechMeme is designed around a smaller,
          faster workflow. Upload an image, add a speech bubble, write a short line, and export in
          seconds. The goal is to make quick meme reactions, short dialogue images, and sticker-style
          overlays feel simple enough to use without friction.
        </p>
        <p className="text-[var(--text-secondary)] leading-relaxed">
          SpeechMeme currently focuses on three core use cases:
        </p>
        <ul className="text-[var(--text-secondary)] leading-relaxed list-disc pl-6 space-y-1">
          <li>Discord Reaction Mode</li>
          <li>Dialogue Meme Mode</li>
          <li>Overlay / Sticker Mode</li>
        </ul>
        <p className="text-[var(--text-secondary)] leading-relaxed">
          That means the product is optimized for speech bubbles, short captions, 2x transparent PNG
          export, animated multi-frame and single-frame GIF export, remixable templates, and
          lightweight editing—not for bloated desktop design suites.
        </p>
        <p className="text-[var(--text-secondary)] leading-relaxed">
          Privacy and speed are core parts of the product. Editing happens in your browser, so your
          files are not uploaded to remote servers during the editing workflow. Exports are
          watermark-free, and on desktop browsers you can also copy the final PNG directly to your
          clipboard for faster sharing.
        </p>
        <p className="text-[var(--text-secondary)] leading-relaxed">
          The current studio includes 8 editable vector bubble styles, 5 self-hosted fonts, 5 color
          themes, 360-degree draggable tails, and supports up to 4 independent bubbles per image.
          PNG is best for razor-sharp 2x quality, transparent stickers, and design reuse. GIF works
          for both lightweight single-frame favorites and multi-frame animated GIFs (auto-optimized
          to ≤480px, ≤15fps, ≤60 frames, and under Discord&apos;s 10MB limit).
        </p>
        <p className="text-[var(--text-secondary)] leading-relaxed">
          If you want a fast way to make reaction images, short dialogue memes, or transparent
          sticker-like visuals, SpeechMeme is built for exactly that.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link href="/" className="btn-arcade-lime h-11 px-6 text-sm">
            Open Studio
          </Link>
          <Link href="/templates/" className="btn-arcade-secondary h-11 px-6 text-sm">
            View Templates
          </Link>
        </div>
      </div>
    </div>
  )
}
