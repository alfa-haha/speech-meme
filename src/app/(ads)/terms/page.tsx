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
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold gradient-text">Terms of Service</h1>
        <p className="text-sm text-gray-text">Effective date: July 21, 2026</p>

        <section className="space-y-2">
          <h2 className="text-2xl font-semibold">Your content</h2>
          <p className="text-gray-text leading-relaxed">
            You must have the rights needed to upload and use every image and text you edit with SpeechMeme. SpeechMeme does not receive, store, host, or publicly display your uploaded editor content. You remain responsible for the works you export, publish, or distribute and for complying with applicable law and third-party rights.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-2xl font-semibold">SpeechMeme templates and assets</h2>
          <p className="text-gray-text leading-relaxed">
            SpeechMeme&apos;s built-in examples, bubble styles, and graphic elements use original material, material clearly permitted for commercial use, or material used under an appropriate license. SpeechMeme does not grant you commercial-use rights in any third-party person, character, film, television, game, trademark, or brand that may appear in content you supply. Any future public template library must record each asset&apos;s source, license, and creation or acquisition date before publication.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-2xl font-semibold">Copyright complaints</h2>
          <p className="text-gray-text leading-relaxed">
            If you believe that a template or asset published by SpeechMeme infringes your copyright, please contact us at <a className="text-primary underline underline-offset-4" href="mailto:hello@speechmeme.org">hello@speechmeme.org</a> with the relevant URL, a description of the work, and your contact details. We will review valid requests promptly.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-2xl font-semibold">Service availability</h2>
          <p className="text-gray-text leading-relaxed">
            The service is provided as-is without warranties. Features may change or be discontinued. For service questions, contact hello@speechmeme.org.
          </p>
        </section>
      </div>
    </div>
  )
}
