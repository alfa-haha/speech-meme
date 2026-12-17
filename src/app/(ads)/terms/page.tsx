import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Terms of Service — SpeechMeme',
  description: 'Review the usage terms for SpeechMeme.',
  path: '/terms/',
})

import JsonLd from '@/components/seo/JsonLd'

export default function TermsPage() {
  return (
    <div className="container-site py-16">
      <JsonLd
        id="ld-breadcrumb-terms"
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
              name: 'Terms',
              item: 'https://speechmeme.org/terms/',
            },
          ],
        }}
      />
      <div className="zine-card max-w-3xl mx-auto p-6 sm:p-10 space-y-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] inline-block pb-1 border-b-4 border-[var(--cta-lime)]">
            Terms of Service
          </h1>
          <p className="mt-3 font-mono text-xs font-semibold text-[var(--text-muted)]">
            Effective date: July 21, 2026
          </p>
        </div>

        <section className="space-y-2">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
            Your content
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            You must have the rights needed to upload and use every image and text you edit with SpeechMeme. SpeechMeme does not receive, store, host, or publicly display your uploaded editor content. You remain responsible for the works you export, publish, or distribute and for complying with applicable law and third-party rights.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
            SpeechMeme templates and assets
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            SpeechMeme&apos;s built-in examples, bubble styles, and graphic elements use original material, material clearly permitted for commercial use, or material used under an appropriate license. SpeechMeme does not grant you commercial-use rights in any third-party person, character, film, television, game, trademark, or brand that may appear in content you supply. Any future public template library must record each asset&apos;s source, license, and creation or acquisition date before publication.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
            Copyright complaints
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            If you believe that a template or asset published by SpeechMeme infringes your copyright, please contact us at <a className="font-semibold text-[var(--text-primary)] underline decoration-[var(--cta-lime)] decoration-2 underline-offset-4 hover:opacity-80" href="mailto:hello@speechmeme.org">hello@speechmeme.org</a> with the relevant URL, a description of the work, and your contact details. We will review valid requests promptly.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
            Service availability
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            The service is provided as-is without warranties. Features may change or be discontinued. For service questions, contact hello@speechmeme.org.
          </p>
        </section>
      </div>
    </div>
  )
}
