import Link from 'next/link'
import JsonLd from '@/components/seo/JsonLd'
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
            <h1 className="text-3xl sm:text-4xl font-bold gradient-text">{h1}</h1>
            <p className="text-base text-gray-text leading-relaxed">{subtitle}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {PNG_HUB_LINKS.map((hub) => {
                const isActive = hub.href === activeCategorySlug
                return (
                  <Link
                    key={hub.href}
                    href={hub.href}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'border-primary bg-primary/20 text-white'
                        : 'border-white/15 bg-white/5 text-gray-300 hover:border-primary/40 hover:text-white'
                    }`}
                  >
                    {hub.label}
                  </Link>
                )
              })}
              <Link
                href="/transparent-speech-bubble-png/"
                className="rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary hover:bg-primary/20"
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

      <section className="py-10 border-t border-white/10">
        <div className="container-site space-y-6 max-w-4xl">
          <article className="card-primary space-y-3">
            <h2 className="text-xl md:text-2xl font-bold text-light-text">{introTitle}</h2>
            {introParagraphs.map((p, idx) => (
              <p key={idx} className="text-gray-text leading-relaxed">
                {p}
              </p>
            ))}
          </article>

          <div className="space-y-3">
            <h2 className="text-xl font-bold text-light-text">
              Popular High-Res Single Bubble Downloads (1024px)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {FEATURED_BUBBLE_PAGES.slice(0, 6).map((item) => (
                <Link
                  key={item.slug}
                  href={`/bubbles/${item.slug}/`}
                  className="card-primary p-4 hover:border-primary/50 transition-colors"
                >
                  <div className="text-sm font-semibold text-primary">{item.h1}</div>
                  <div className="mt-1 text-xs text-gray-400 line-clamp-2">{item.subtitle}</div>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-4">
            <h2 className="text-2xl font-bold gradient-text">Frequently Asked Questions</h2>
            {faqs.map((faq) => (
              <article key={faq.question} className="card-primary">
                <h3 className="text-lg font-semibold text-primary mb-2">{faq.question}</h3>
                <p className="text-gray-text leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
