import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Download } from 'lucide-react'
import BubbleStudio from '@/components/studio/BubbleStudio'
import JsonLd from '@/components/seo/JsonLd'
import FaqBubbleAccordion from '@/components/landing/FaqBubbleAccordion'
import { ToastProvider } from '@/components/ui/Toast'
import {
  bubbleAssetToPreset,
  FEATURED_BUBBLE_PAGES,
  getFeaturedBubblePage,
} from '@/lib/bubbles/catalog'
import { createPageMetadata, SITE_URL } from '@/lib/seo/pageMetadata'

export function generateStaticParams() {
  return FEATURED_BUBBLE_PAGES.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const resolved = getFeaturedBubblePage(slug)
  if (!resolved) {
    return {}
  }

  return createPageMetadata({
    title: resolved.meta.title,
    description: resolved.meta.description,
    path: `/bubbles/${slug}/`,
    ogImage: resolved.asset.png1024 ?? resolved.asset.png512,
  })
}

const checkerboardStyle = {
  backgroundColor: '#1D1F27',
  backgroundImage:
    'linear-gradient(45deg, #262934 25%, transparent 25%), linear-gradient(-45deg, #262934 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #262934 75%), linear-gradient(-45deg, transparent 75%, #262934 75%)',
  backgroundSize: '20px 20px',
  backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
}

export default async function FeaturedBubbleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const resolved = getFeaturedBubblePage(slug)
  if (!resolved) {
    notFound()
  }

  const { meta, asset } = resolved
  const pageUrl = `${SITE_URL}/bubbles/${meta.slug}/`
  const related = FEATURED_BUBBLE_PAGES.filter((item) => item.slug !== meta.slug).slice(0, 6)

  return (
    <ToastProvider>
      <div className="min-h-screen">
        <JsonLd
          id="ld-image-object"
          data={{
            '@context': 'https://schema.org',
            '@type': 'ImageObject',
            name: meta.h1,
            description: meta.description,
            contentUrl: `${SITE_URL}${asset.png1024 ?? asset.png512}`,
            thumbnailUrl: `${SITE_URL}${asset.png512}`,
            encodingFormat: 'image/png',
            width: 1024,
            height: 1024,
            acquireLicensePage: pageUrl,
          }}
        />
        <JsonLd
          id="ld-faq"
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            inLanguage: 'en',
            mainEntity: meta.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }}
        />

        <section className="pt-6 pb-10">
          <div className="container-site space-y-6">
            <nav aria-label="Breadcrumb" className="text-xs text-[var(--text-muted)] flex items-center gap-2">
              <Link href="/" className="hover:text-[var(--text-primary)] transition-colors">Home</Link>
              <span>/</span>
              <Link href="/speech-bubble-png/" className="hover:text-[var(--text-primary)] transition-colors">Transparent PNGs</Link>
              <span>/</span>
              <span className="font-semibold text-[var(--text-primary)]">{meta.h1}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6 items-start">
              {/* Preview + Direct Downloads */}
              <div className="zine-card space-y-4 p-4">
                <div
                  className="flex aspect-square w-full items-center justify-center rounded-xl border-2 border-[var(--stage-ring)] p-6"
                  style={checkerboardStyle}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset.png1024 ?? asset.png512}
                    alt={asset.alt}
                    width={512}
                    height={512}
                    className="h-full w-full object-contain drop-shadow"
                  />
                </div>
                <div className="space-y-2.5">
                  <a
                    href={asset.png1024 ?? asset.png512}
                    download={`${meta.slug}-1024.png`}
                    className="btn-arcade-lime h-11 w-full text-sm"
                  >
                    <Download className="h-4 w-4" />
                    Download 1024px PNG
                  </a>
                  <a
                    href={asset.png512}
                    download={`${meta.slug}-512.png`}
                    className="btn-arcade-secondary h-9 w-full text-xs"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download 512px PNG ({(asset.bytes512 / 1024).toFixed(1)} KB)
                  </a>
                </div>
                <p className="font-mono text-xs text-[var(--text-muted)]">{meta.specsSummary}</p>
              </div>

              {/* Heading + Best For + Embedded Transparent Studio */}
              <div className="space-y-4">
                <header className="space-y-2">
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                    {meta.h1}
                  </h1>
                  <p className="text-sm text-[var(--text-secondary)]">{meta.subtitle}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {meta.bestFor.map((use) => (
                      <span
                        key={use}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-tray)] px-2.5 py-0.5 text-xs font-semibold text-[var(--text-primary)]"
                      >
                        {use}
                      </span>
                    ))}
                  </div>
                </header>

                <BubbleStudio key={asset.id} preset={bubbleAssetToPreset(asset)} />
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 border-t-2 border-[var(--border-subtle)]">
          <div className="container-site max-w-4xl space-y-6">
            <div className="space-y-3">
              <h2 className="font-display text-xl font-extrabold text-[var(--text-primary)]">
                More Transparent Speech Bubble PNGs
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/bubbles/${item.slug}/`}
                    className="zine-card p-4 block"
                  >
                    <div className="font-display text-sm font-extrabold text-[var(--text-primary)]">
                      {item.h1}
                    </div>
                    <div className="mt-1 text-xs text-[var(--text-secondary)] line-clamp-2">
                      {item.subtitle}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                Frequently Asked Questions
              </h2>
              <FaqBubbleAccordion faqs={meta.faqs} />
            </div>
          </div>
        </section>
      </div>
    </ToastProvider>
  )
}
