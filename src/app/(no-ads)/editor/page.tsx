import type { Metadata } from 'next'
import Link from 'next/link'
import { Suspense } from 'react'
import EditorClient from './EditorClient'
import { compactFaqItems } from '@/lib/content/siteFaq'
import JsonLd from '@/components/seo/JsonLd'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Speech Bubble Editor — Free PNG & GIF Export',
  description:
    'Add speech bubbles and captions to any image online. Export as transparent PNG or static GIF. No watermark, private in-browser, 15 bubble styles, 5 text presets, and up to 2 bubbles. Static GIF is single-frame only.',
  path: '/editor/',
})

export default function EditorPage() {
  return (
    <div className="container-site py-16 space-y-12">
      <JsonLd
        id="ld-editor-faq"
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: compactFaqItems.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }}
      />
      <JsonLd
        id="ld-editor-webapp"
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: 'SpeechMeme Speech Bubble Editor',
          url: 'https://speechmeme.org/editor/',
          applicationCategory: 'MultimediaApplication',
          applicationSubCategory: 'ImageEditing',
          operatingSystem: 'Web',
          isAccessibleForFree: true,
          browserRequirements: 'Modern browser. Copy PNG is available on desktop browsers.',
          description:
            'Free speech bubble editor with private in-browser editing. Export as transparent PNG or static GIF with no watermark. Static GIF is single-frame only, and multi-frame animated GIF editing is not supported.',
          featureList: [
            'Transparent PNG export',
            'Static GIF export',
            'Single-frame static GIF only',
            'No watermark',
            'Private in-browser editing',
            '15 bubble styles',
            '5 text presets',
            'Maximum 2 bubbles per image',
            'Desktop copy PNG to clipboard',
          ],
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
          termsOfService: 'https://speechmeme.org/terms/',
          privacyPolicy: 'https://speechmeme.org/privacy/',
        }}
      />

      <header className="max-w-4xl space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text">Speech Bubble Editor</h1>
        <p className="text-lg text-gray-text leading-relaxed">
          Add speech bubbles and captions to any image, then export as PNG or static GIF.
        </p>
        <ul className="flex flex-wrap gap-2 text-sm">
          {[
            'Transparent PNG',
            'Static GIF',
            'No watermark',
            'Private in-browser',
            '15 bubble styles',
            'Max 2 bubbles',
          ].map((item) => (
            <li key={item} className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-light-text">
              {item}
            </li>
          ))}
        </ul>
        <p className="text-sm text-gray-text">
          PNG is best for clean quality and transparent overlays. Static GIF is handy for Discord saving, favorites,
          and quick chat reuse. Static GIF export is single-frame only.
        </p>
      </header>

      <section id="editor-workspace" aria-label="Meme editor">
        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-4 lg:gap-8 items-start lg:grid-cols-[4fr_6fr]">
              <div className="min-w-0">
                <div className="relative h-[420px] w-full overflow-hidden rounded-xl border-2 border-dashed border-gray-600 bg-gray-900/30 lg:h-[560px]" />
              </div>
              <div className="block">
                <div className="card-primary min-h-[240px] animate-pulse" />
              </div>
            </div>
          }
        >
          <EditorClient />
        </Suspense>
      </section>

      <section className="space-y-5 max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-bold text-light-text">
          Why creators use this speech bubble editor
        </h2>
        <p className="text-gray-text leading-8">
          SpeechMeme is a free online speech bubble editor that helps you add speech bubbles to an
          image in seconds. Upload a JPG, JPEG, PNG, or WEBP, pick a bubble style, type a short
          caption, and export as PNG or static GIF. If you want a simple way to create dialogue-style
          images for memes, comics, reactions, or quick social posts, this editor is built to be fast
          and straightforward.
        </p>
        <p className="text-gray-text leading-8">
          Creators use SpeechMeme because it focuses on the essentials: clean exports, no watermark,
          and private in-browser editing. PNG is the best pick when you want clean quality,
          transparent overlays, or design reuse. On desktop browsers, you can also copy the exported
          PNG directly to your clipboard for quick paste into chat apps, documents, or design tools.
          If you want something easy to save and reuse in Discord, static GIF is the better fit.
        </p>
        <p className="text-gray-text leading-8">
          The editor includes 15 bubble styles and 5 text presets to match different meme and
          dialogue looks. You can add up to 2 speech bubbles per image in the current version. Static
          GIF export is single-frame only, and multi-frame animated GIF editing is not supported.
          Custom output sizes and HD scaling are not available at the moment. If you need a fast,
          watermark-free speech bubble generator for static images, SpeechMeme is designed to get you
          from upload to export in one clean workflow.
        </p>
        <p className="text-gray-text leading-8">
          Looking for ready-to-remix examples?{' '}
          <Link href="/examples/" className="text-primary hover:underline underline-offset-2">
            Browse our examples gallery
          </Link>
          . Prefer a general speech bubble generator overview?{' '}
          <Link
            href="/speech-bubble-generator/"
            className="text-primary hover:underline underline-offset-2"
          >
            Start here
          </Link>
          . Need transparent overlays specifically?{' '}
          <Link
            href="/transparent-speech-bubble-png/"
            className="text-primary hover:underline underline-offset-2"
          >
            Read about transparent PNG output
          </Link>
          .
        </p>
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
