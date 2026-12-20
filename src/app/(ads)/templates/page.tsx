import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Download, SlidersHorizontal } from 'lucide-react'
import FaqBubbleAccordion from '@/components/landing/FaqBubbleAccordion'
import TemplatesGallery from '@/components/templates/TemplatesGallery'
import JsonLd from '@/components/seo/JsonLd'
import { BUBBLE_PNG_CATALOG, type BubblePngAsset } from '@/lib/bubbles/catalog'
import { LIBRARY_PAGES } from '@/lib/content/libraryPages'
import { createPageMetadata, SITE_URL } from '@/lib/seo/pageMetadata'

const content = LIBRARY_PAGES.templates

export const metadata: Metadata = createPageMetadata({
  title: content.seoTitle,
  description: content.metaDescription,
  path: content.canonicalPath,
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
          name: content.h1,
          url: `${SITE_URL}${content.canonicalPath}`,
          description: content.metaDescription,
          inLanguage: 'en',
        }}
      />
      <JsonLd
        id="ld-faq"
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          inLanguage: 'en',
          mainEntity: content.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }}
      />

      <header className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            {content.h1}
          </h1>
          <span className="inline-flex self-start md:self-auto items-center -rotate-[1.5deg] rounded-lg border-2 border-[#0B0C10] bg-[var(--cta-lime)] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wide text-[#0B0C10] shadow-[2px_2px_0_#0B0C10] shrink-0">
            {content.badge}
          </span>
        </div>
        <p className="max-w-4xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          {content.subtitle}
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

      {/* Secondary Fold: Editable Scene Examples */}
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
          {content.introTitle}
        </h2>
        {content.introParagraphs.map((paragraph, idx) => (
          <p key={idx} className="leading-relaxed text-[var(--text-secondary)]">
            {paragraph}
          </p>
        ))}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--border-subtle)]">
          {content.crossLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-tray)] px-3 py-1.5 text-xs font-display font-bold text-[var(--text-primary)] hover:border-[#0B0C10] hover:bg-[var(--cta-lime)] hover:text-[#0B0C10] transition-colors"
            >
              {link.label} →
            </Link>
          ))}
        </div>
      </section>

      <section id="faq" className="max-w-4xl space-y-6">
        <h2 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
          Frequently Asked Questions
        </h2>
        <FaqBubbleAccordion faqs={content.faqs} />
      </section>
    </div>
  )
}
