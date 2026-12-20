import Link from 'next/link'
import JsonLd from '@/components/seo/JsonLd'
import FaqBubbleAccordion from '@/components/landing/FaqBubbleAccordion'
import PngLibraryClient from '@/components/bubbles/PngLibraryClient'
import {
  FEATURED_BUBBLE_PAGES,
  type BubblePngAsset,
} from '@/lib/bubbles/catalog'
import { SITE_URL } from '@/lib/seo/pageMetadata'

interface PngCategoryPageProps {
  pageUrl: string
  h1: string
  subtitle: string
  badge?: string
  activeCategorySlug: string
  assets: BubblePngAsset[]
  showAllStylesFilter?: boolean
  introTitle: string
  introParagraphs: string[]
  steps?: Array<{ title: string; description: string }>
  faqs: Array<{ question: string; answer: string }>
  crossLinks?: Array<{ href: string; label: string }>
}

const PNG_HUB_LINKS = [
  { href: '/speech-bubble-png/', label: 'All Speech Bubble PNGs (84+)' },
  { href: '/thought-bubble-png/', label: 'Thought Bubble PNGs' },
  { href: '/text-bubble-png/', label: 'Text Bubble PNGs' },
  { href: '/manga-speech-bubble-png/', label: 'Manga Bubble PNGs' },
]

export default function PngCategoryPage({
  pageUrl,
  h1,
  subtitle,
  badge,
  activeCategorySlug,
  assets,
  showAllStylesFilter = false,
  introTitle,
  introParagraphs,
  steps,
  faqs,
  crossLinks,
}: PngCategoryPageProps) {
  return (
    <div className="min-h-screen">
      <JsonLd
        id="ld-collection"
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: h1,
          url: pageUrl,
          description: subtitle,
          inLanguage: 'en',
        }}
      />
      <JsonLd
        id="ld-image-gallery"
        data={{
          '@context': 'https://schema.org',
          '@type': 'ImageGallery',
          name: h1,
          url: pageUrl,
          description: subtitle,
          inLanguage: 'en',
          associatedMedia: assets.slice(0, 24).map((asset) => ({
            '@type': 'ImageObject',
            name: asset.title,
            description: asset.alt,
            contentUrl: `${SITE_URL}${asset.png1024 ?? asset.png512}`,
            thumbnailUrl: `${SITE_URL}${asset.png512}`,
            encodingFormat: 'image/png',
            width: asset.png1024 ? 1024 : 512,
            height: asset.png1024 ? 1024 : 512,
          })),
        }}
      />
      <JsonLd
        id="ld-faq"
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          inLanguage: 'en',
          mainEntity: faqs.map((faq) => ({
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
          <header className="space-y-3">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
                {h1}
              </h1>
              {badge ? (
                <span className="inline-flex self-start md:self-auto items-center -rotate-[1.5deg] rounded-lg border-2 border-[#0B0C10] bg-[var(--cta-lime)] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wide text-[#0B0C10] shadow-[2px_2px_0_#0B0C10] shrink-0">
                  {badge}
                </span>
              ) : null}
            </div>
            <p className="max-w-4xl text-base text-[var(--text-secondary)] leading-relaxed">
              {subtitle}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {PNG_HUB_LINKS.map((hub) => {
                const isActive = hub.href === activeCategorySlug
                return (
                  <Link
                    key={hub.href}
                    href={hub.href}
                    className={
                      isActive
                        ? 'rounded-full border-2 border-[#0B0C10] bg-[var(--cta-lime)] px-3.5 py-1.5 text-xs font-bold text-[#0B0C10] shadow-[0_2px_0_#0B0C10]'
                        : 'rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:border-[var(--stage-ring)] hover:text-[var(--text-primary)] transition-colors'
                    }
                  >
                    {hub.label}
                  </Link>
                )
              })}
              <Link
                href="/transparent-speech-bubble-png/"
                className="rounded-full border-2 border-[#0B0C10] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-display font-extrabold text-[var(--text-primary)] shadow-[0_2px_0_#0B0C10] hover:bg-[var(--cta-lime)] hover:text-[#0B0C10] transition-colors"
              >
                Open Custom PNG Studio →
              </Link>
            </div>
          </header>

          <PngLibraryClient
            assets={assets}
            showAllCategoriesFilter={showAllStylesFilter}
          />
        </div>
      </section>

      <section className="py-10 border-t-2 border-[var(--border-subtle)]">
        <div className="container-site space-y-8 max-w-4xl">
          {steps && steps.length > 0 ? (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
                How to Use
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {steps.map((step, index) => (
                  <article key={step.title} className="zine-card p-4 space-y-2">
                    <span className="inline-flex items-center -rotate-2 rounded-md border-2 border-[#0B0C10] bg-[var(--cta-lime)] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#0B0C10] shadow-[2px_2px_0_#0B0C10]">
                      {`STEP 0${index + 1}`}
                    </span>
                    <h3 className="font-display text-base font-extrabold text-[var(--text-primary)]">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {step.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ) : null}

          <article className="zine-card p-6 space-y-3">
            <h2 className="font-display text-xl md:text-2xl font-extrabold text-[var(--text-primary)]">
              {introTitle}
            </h2>
            {introParagraphs.map((p, idx) => (
              <p key={idx} className="text-[var(--text-secondary)] leading-relaxed">
                {p}
              </p>
            ))}
            {crossLinks && crossLinks.length > 0 ? (
              <div className="flex flex-wrap gap-2 pt-3 border-t border-[var(--border-subtle)]">
                {crossLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-tray)] px-3 py-1.5 text-xs font-display font-bold text-[var(--text-primary)] hover:border-[#0B0C10] hover:bg-[var(--cta-lime)] hover:text-[#0B0C10] transition-colors"
                  >
                    {link.label} →
                  </Link>
                ))}
              </div>
            ) : null}
          </article>

          <div className="space-y-3">
            <h2 className="font-display text-xl font-extrabold text-[var(--text-primary)]">
              Popular High-Res Single Bubble Downloads (1024px)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {FEATURED_BUBBLE_PAGES.slice(0, 6).map((item) => (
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

          <div className="space-y-4 pt-4">
            <h2 className="font-display text-2xl font-extrabold text-[var(--text-primary)]">
              Frequently Asked Questions
            </h2>
            <FaqBubbleAccordion faqs={faqs} />
          </div>
        </div>
      </section>
    </div>
  )
}
