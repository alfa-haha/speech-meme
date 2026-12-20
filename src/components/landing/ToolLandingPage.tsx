import Link from 'next/link'
import BubbleStudio from '@/components/studio/BubbleStudio'
import JsonLd from '@/components/seo/JsonLd'
import { ToastProvider } from '@/components/ui/Toast'
import type { PagePresetConfig } from '@/lib/studio/types'
import ToolCardMiniBubble, { ToolCardCategoryBadge } from './ToolCardMiniBubble'
import FaqBubbleAccordion from './FaqBubbleAccordion'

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
  badge?: string
  dropzoneHint?: string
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
  badge,
  dropzoneHint,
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
            image: ['https://speechmeme.org/brand/og-default.png'],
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
              '5 self-hosted fonts and 5 color themes',
              'Up to 4 multi-character bubbles per image',
              '360-degree draggable bubble tails',
              'Discord transparent top, bottom, and dual cutout mode',
              'True alpha 2x transparent PNG export',
              'Multi-frame animated GIF export (<=480px, <=15fps, <=60 frames, <=10MB)',
              'No watermark, no signup, and local in-browser processing',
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
            <header className="flex flex-col gap-1.5 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[var(--text-primary)]">
                  {h1}
                </h1>
                <span className="inline-flex self-center md:self-auto items-center -rotate-[1.5deg] rounded-lg border-2 border-[#0B0C10] bg-[var(--cta-lime)] px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wide text-[#0B0C10] shadow-[2px_2px_0_#0B0C10] shrink-0">
                  {badge ??
                    (lang === 'es'
                      ? 'GRATIS · SIN MARCA DE AGUA · PNG & GIF'
                      : 'FREE · NO WATERMARK · 2X PNG & GIF')}
                </span>
              </div>
              <p className="text-sm text-[var(--text-secondary)] max-w-3xl">{subtitle}</p>
            </header>

            <BubbleStudio
              key={preset.slug}
              preset={preset}
              dropzoneHint={dropzoneHint}
            />
          </div>
        </section>

        {/* Below the fold: Bento Comic Tool Wall */}
        <section className="py-12 border-t-2 border-[var(--border-subtle)] bg-[var(--bg-tray)]/55">
          <div className="container-site space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                Explore Specialized Speech Bubble Tools
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Jump directly to dedicated meme workflows, transparent PNG overlays, and remixable templates.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {crossLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group zine-card p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <ToolCardCategoryBadge href={item.href} lang={lang} />
                      <ToolCardMiniBubble href={item.href} lang={lang} />
                    </div>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[var(--text-primary)] group-hover:underline decoration-[var(--cta-lime)] decoration-2 underline-offset-4 mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-display font-bold text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
                    {lang === 'es' ? 'Abrir herramienta →' : 'Open tool →'}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works: 3-Panel Horizontal Comic Strip */}
        <section className="py-12 border-t-2 border-[var(--border-subtle)]">
          <div className="container-site space-y-6">
            <h2 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
              How It Works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {steps.map((step, index) => {
                const panelTone =
                  index === 0
                    ? 'bg-[#B8FF01] text-[#0B0C10]'
                    : index === 1
                      ? 'bg-[#00E5FF] text-[#0B0C10]'
                      : 'bg-[#FF3D8B] text-white'
                return (
                  <article key={step.title} className="zine-card h-full p-5 flex flex-col">
                    <span
                      className={`inline-flex self-start items-center -rotate-2 rounded-md border-2 border-[#0B0C10] px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wider shadow-[2px_2px_0_#0B0C10] mb-3 ${panelTone}`}
                    >
                      {`PANEL #0${index + 1}`}
                    </span>
                    <h3 className="font-display text-lg font-extrabold tracking-tight text-[var(--text-primary)] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {step.description}
                    </p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Specialized Guide & Use Cases */}
        <section className="pb-12">
          <div className="container-site space-y-6 max-w-4xl">
            {articleSections.map((section) => (
              <article key={section.heading} className="zine-card p-6 sm:p-7 space-y-3">
                <h2 className="font-display text-xl md:text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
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
            <h2 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Frequently Asked Questions
            </h2>
            <FaqBubbleAccordion faqs={faqs} />
          </div>
        </section>
      </div>
    </ToastProvider>
  )
}
