import Link from 'next/link'
import BubbleStudio from '@/components/studio/BubbleStudio'
import JsonLd from '@/components/seo/JsonLd'
import { ToastProvider } from '@/components/ui/Toast'
import type { PagePresetConfig } from '@/lib/studio/types'

export interface ToolFaqItem {
  question: string
  answer: string
}

export interface ToolCrossLink {
  href: string
  title: string
  description: string
}

export interface ToolArticleSection {
  heading: string
  paragraphs: string[]
}

export interface ToolLandingPageProps {
  pageUrl: string
  h1: string
  subtitle: string
  preset: PagePresetConfig
  appName: string
  appDescription: string
  lang?: 'en' | 'es'
  crossLinks: ToolCrossLink[]
  steps: Array<{ title: string; description: string }>
  articleSections: ToolArticleSection[]
  faqs: ToolFaqItem[]
}

export default function ToolLandingPage({
  pageUrl,
  h1,
  subtitle,
  preset,
  appName,
  appDescription,
  lang = 'en',
  crossLinks,
  steps,
  articleSections,
  faqs,
}: ToolLandingPageProps) {
  return (
    <ToastProvider>
      <div className="min-h-screen">
        <JsonLd
          id={`ld-webapp-${preset.slug}`}
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: appName,
            url: pageUrl,
            applicationCategory: 'MultimediaApplication',
            applicationSubCategory: 'ImageEditing',
            operatingSystem: 'Web',
            browserRequirements: 'Modern browser. Clipboard copy best on desktop.',
            description: appDescription,
            inLanguage: lang,
            isAccessibleForFree: true,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
            image: ['https://speechmeme.org/brand/android-chrome-512x512.png'],
            publisher: {
              '@type': 'Organization',
              name: 'SpeechMeme',
              url: 'https://speechmeme.org/',
              logo: {
                '@type': 'ImageObject',
                url: 'https://speechmeme.org/brand/logo.png',
              },
            },
            featureList: [
              '8 editable vector bubble styles',
              'Up to 4 multi-character bubbles per image',
              '360-degree draggable bubble tails',
              'Discord transparent cutout mode',
              'Transparent PNG export',
              'Discord GIF export',
              'No watermark & no signup',
              'Private in-browser editing',
            ],
            termsOfService: 'https://speechmeme.org/terms/',
            privacyPolicy: 'https://speechmeme.org/privacy/',
          }}
        />
        <JsonLd
          id="ld-faq"
          data={{
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            inLanguage: lang,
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

        {/* Zone 2 & Zone 3: Above-the-fold H1 + BubbleStudio */}
        <section className="pt-3 pb-8">
          <div className="container-site space-y-3">
            <header className="flex flex-col gap-1 text-center md:text-left">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-light-text">
                {h1}
              </h1>
              <p className="text-sm text-gray-text">{subtitle}</p>
            </header>

            <BubbleStudio preset={preset} />
          </div>
        </section>

        {/* Below the fold: Internal cross-linking */}
        <section
          className="py-12 border-t border-white/10"
          style={{ background: 'rgba(255,255,255,0.015)' }}
        >
          <div className="container-site space-y-6">
            <div>
              <h2 className="text-2xl font-bold gradient-text">
                Explore Specialized Speech Bubble Tools
              </h2>
              <p className="mt-1 text-sm text-gray-text">
                Jump directly to dedicated meme workflows, transparent PNG overlays, and remixable templates.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {crossLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="card-primary hover:border-primary/50 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-base font-semibold text-primary mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-text leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-12">
          <div className="container-site space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-light-text">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {steps.map((step, index) => (
                <article key={step.title} className="card-primary h-full">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                    Step {index + 1}
                  </p>
                  <h3 className="text-lg font-semibold text-light-text mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-gray-text leading-relaxed">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Specialized Guide & Use Cases */}
        <section className="pb-12">
          <div className="container-site space-y-6 max-w-4xl">
            {articleSections.map((section) => (
              <article key={section.heading} className="card-primary space-y-3">
                <h2 className="text-xl md:text-2xl font-bold text-light-text">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-gray-text leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </section>

        {/* Page-Specific FAQ */}
        <section id="faq" className="pb-16">
          <div className="container-site max-w-4xl space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold gradient-text">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <article key={faq.question} className="card-primary">
                  <h3 className="text-lg font-semibold text-primary mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-gray-text leading-relaxed">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </ToastProvider>
  )
}
