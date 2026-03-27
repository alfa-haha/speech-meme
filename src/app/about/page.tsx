import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'About SpeechMeme',
  description:
    'SpeechMeme is a lightweight speech bubble meme editor built for short captions, transparent PNG export, and remixable templates.',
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
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold gradient-text">About SpeechMeme</h1>
        <p className="text-gray-text leading-relaxed">
          SpeechMeme is a lightweight speech bubble meme editor built for one focused job: helping
          you turn images into fast, shareable speech-bubble memes with short captions and clean
          transparent PNG output.
        </p>
        <p className="text-gray-text leading-relaxed">
          Instead of trying to be a full design tool, SpeechMeme is designed around a smaller,
          faster workflow. Upload an image, add a speech bubble, write a short line, and export in
          seconds. The goal is to make quick meme reactions, short dialogue images, and sticker-style
          overlays feel simple enough to use without friction.
        </p>
        <p className="text-gray-text leading-relaxed">
          SpeechMeme currently focuses on three core use cases:
        </p>
        <ul className="text-gray-text leading-relaxed list-disc pl-6 space-y-1">
          <li>Discord Reaction Mode</li>
          <li>Dialogue Meme Mode</li>
          <li>Overlay / Sticker Mode</li>
        </ul>
        <p className="text-gray-text leading-relaxed">
          That means the product is optimized for speech bubbles, short captions, transparent PNG
          export, remixable examples, and lightweight editing—not for complex layouts or full-scale
          image composition.
        </p>
        <p className="text-gray-text leading-relaxed">
          Privacy and speed are core parts of the product. Editing happens in your browser, so your
          files are not uploaded to remote servers during the editing workflow. Exports are
          watermark-free, and on desktop browsers you can also copy the final PNG directly to your
          clipboard for faster sharing.
        </p>
        <p className="text-gray-text leading-relaxed">
          The current version includes 15 bubble styles, 5 text presets, and supports up to 2 speech
          bubbles per image. Export supports PNG plus Discord-friendly static GIF in this version. SpeechMeme is intentionally narrow
          by design: it focuses on the classic speech bubble format and tries to do that one job
          well.
        </p>
        <p className="text-gray-text leading-relaxed">
          If you want a fast way to make reaction images, short dialogue memes, or transparent
          sticker-like visuals, SpeechMeme is built for exactly that.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link href="/editor" className="btn-primary">
            Open Editor
          </Link>
          <Link href="/examples" className="btn-secondary">
            View Examples
          </Link>
        </div>
      </div>
    </div>
  )
}
