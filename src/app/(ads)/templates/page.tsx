import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Download, SlidersHorizontal } from 'lucide-react'
import TemplatesGallery from '@/components/templates/TemplatesGallery'
import JsonLd from '@/components/seo/JsonLd'
import { BUBBLE_PNG_CATALOG, type BubblePngAsset } from '@/lib/bubbles/catalog'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Speech Bubble Meme Templates — Blank PNGs & Remix',
  description:
    'Download blank transparent speech bubble overlays & cutout frames (512px & 1024px PNG), or remix 10 editable scene examples online — free, no watermark.',
  path: '/templates/',
})

const FEATURED_BLANK_OVERLAY_IDS = [
  'classic-bl-white',
  'classic-br-white',
  'classic-bc-white',
  'classic-bl-clear',
  'classic-bl-dark',
  'thought-bl-white',
  'thought-br-white',
  'manga-bl-white',
  'shout-bl-yellow',
  'whisper-bl-white',
  'chat-blue-bl-blue',
  'pixel-bl-white',
] as const

const blankOverlays: BubblePngAsset[] = FEATURED_BLANK_OVERLAY_IDS.map((id) =>
  BUBBLE_PNG_CATALOG.find((item) => item.id === id),
).filter((item): item is BubblePngAsset => Boolean(item))

const checkerboardStyle = {
  backgroundColor: 'var(--stage-checker-a)',
  backgroundImage:
    'linear-gradient(45deg, var(--stage-checker-b) 25%, transparent 25%), linear-gradient(-45deg, var(--stage-checker-b) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--stage-checker-b) 75%), linear-gradient(-45deg, transparent 75%, var(--stage-checker-b) 75%)',
  backgroundSize: '16px 16px',
  backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
}

export default function TemplatesPage() {
  return (
    <div className="container-site py-12 space-y-14">
      <JsonLd
        id="ld-collection-templates"
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Speech Bubble Meme Templates',
          url: 'https://speechmeme.org/templates/',
          description:
            'Blank transparent speech bubble overlays, cutout frames, and ready-to-remix editable meme examples.',
          inLanguage: 'en',
        }}
      />

      <header className="max-w-4xl space-y-4">
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Blank Speech Bubble Templates &amp; Cutout Overlays
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          Grab blank transparent speech bubble PNG frames for Discord, CapCut, Figma, and Photoshop — or scroll down to remix 10 editable scene examples right in the studio.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/discord-speech-bubble-maker/" className="btn-arcade-discord h-10 px-5 text-sm">
            Discord Cutout Studio
          </Link>
          <Link
            href="/speech-bubble-png/"
            className="btn-arcade-lime h-10 px-5 text-sm"
          >
            Browse All 84+ PNG Overlays
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      {/* Primary Fold: Curated Blank Transparent Bubble Frames */}
      <section className="space-y-5" aria-labelledby="blank-overlays-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="blank-overlays-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)]"
            >
              Blank Transparent Bubble Frames
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Instant 1-click alpha-transparent PNG downloads — zero text, zero watermark.
            </p>
          </div>
          <Link
            href="/speech-bubble-png/"
            className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[var(--text-primary)] underline decoration-[var(--cta-lime)] decoration-2 underline-offset-4 hover:opacity-80"
          >
            Browse All 84+ PNG Overlays
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {blankOverlays.map((asset) => {
            const downloadHref = asset.png1024 ?? asset.png512
            const customizeHref = asset.featuredSlug
              ? `/bubbles/${asset.featuredSlug}/`
              : '/transparent-speech-bubble-png/'

            return (
              <article key={asset.id} className="zine-card flex flex-col overflow-hidden">
                <div
                  className="flex aspect-square items-center justify-center border-b border-[var(--border-subtle)] p-4"
                  style={checkerboardStyle}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset.png512}
                    alt={asset.alt}
                    width={512}
                    height={512}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain drop-shadow-sm"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
                  <div>
                    <h3 className="font-display text-sm font-extrabold text-[var(--text-primary)] leading-snug">
                      {asset.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] font-medium text-[var(--text-muted)]">
                      {asset.tailLabel} · {asset.themeLabel}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <a
                      href={downloadHref}
                      download={`${asset.id}.png`}
                      className="btn-arcade-lime h-9 w-full px-2.5 text-xs whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download PNG
                    </a>
                    <Link
                      href={customizeHref}
                      className="btn-arcade-secondary h-8 w-full px-2.5 text-[11px] whitespace-nowrap"
                    >
                      <SlidersHorizontal className="h-3 w-3" />
                      Customize in Studio
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="pt-2">
          <Link
            href="/speech-bubble-png/"
            className="btn-arcade-secondary h-10 px-5 text-sm"
          >
            Browse All 84+ PNG Overlays
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Secondary Fold: Legacy Editable Scene Examples */}
      <section className="space-y-5 border-t-2 border-[var(--border-subtle)] pt-12" aria-labelledby="scene-examples-heading">
        <div>
          <h2
            id="scene-examples-heading"
            className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)]"
          >
            Editable Scene Examples
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Filter ready-made reaction, two-person dialogue, animated GIF, and sticker scenes to remix directly in the studio.
          </p>
        </div>

        <TemplatesGallery />
      </section>

      <section className="zine-card max-w-4xl p-6 sm:p-7 space-y-4">
        <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
          Remixable speech bubble templates for every format
        </h2>
        <p className="leading-relaxed text-[var(--text-secondary)]">
          Every template opens directly inside SpeechMeme&apos;s browser-based studio with editable text, 360-degree draggable tails, and up to 4 bubbles per image. Swap between Classic, Thought, Manga, Shout, Whisper, Chat, and Pixel styles without starting from scratch.
        </p>
        <div className="grid grid-cols-1 gap-4 pt-2 md:grid-cols-3">
          <Link
            href="/discord-speech-bubble-maker/"
            className="zine-card p-4 font-display text-sm font-extrabold text-[var(--text-primary)]"
          >
            Discord Speech Bubble Maker
          </Link>
          <Link
            href="/speech-bubble-gif-maker/"
            className="zine-card p-4 font-display text-sm font-extrabold text-[var(--text-primary)]"
          >
            Speech Bubble GIF Maker
          </Link>
          <Link
            href="/thought-bubble-generator/"
            className="zine-card p-4 font-display text-sm font-extrabold text-[var(--text-primary)]"
          >
            Thought Bubble Generator
          </Link>
        </div>
      </section>
    </div>
  )
}
