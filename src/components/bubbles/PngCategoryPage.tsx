import Link from 'next/link'
import JsonLd from '@/components/seo/JsonLd'
import FaqBubbleAccordion from '@/components/landing/FaqBubbleAccordion'
import PngLibraryClient from '@/components/bubbles/PngLibraryClient'
import {
  FEATURED_BUBBLE_PAGES,
  type BubblePngAsset,
} from '@/lib/bubbles/catalog'

interface PngCategoryPageProps {
  pageUrl: string
  h1: string
  subtitle: string
  activeCategorySlug: string
  assets: BubblePngAsset[]
  showAllStylesFilter?: boolean
  introTitle: string
  introParagraphs: string[]
  faqs: Array<{ question: string; answer: string }>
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
  activeCategorySlug,
  assets,
  showAllStylesFilter = false,
  introTitle,
  introParagraphs,
  faqs,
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
          <header className="max-w-4xl space-y-3">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              {h1}
            </h1>
            <p className="text-base text-[var(--text-secondary)] leading-relaxed">{subtitle}</p>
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
        <div className="container-site space-y-6 max-w-4xl">
          <article className="zine-card p-6 space-y-3">
            <h2 className="font-display text-xl md:text-2xl font-extrabold text-[var(--text-primary)]">
              {introTitle}
            </h2>
            {introParagraphs.map((p, idx) => (
              <p key={idx} className="text-[var(--text-secondary)] leading-relaxed">
                {p}
              </p>
            ))}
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
