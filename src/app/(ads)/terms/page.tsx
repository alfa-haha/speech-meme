import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Terms of Service',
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
        <p className="text-gray-text leading-relaxed">
          By using SpeechMeme you agree to only upload images and text you have the rights to use.
          You remain fully responsible for the content you create. SpeechMeme provides creative tools
          but does not host or distribute your work.
        </p>
        <p className="text-gray-text leading-relaxed">
          The service is offered as-is without warranties. Features may change or be discontinued at any time.
          If you encounter issues or have requests, please reach out via contact@speechmeme.org.
        </p>
      </div>
    </div>
  )
}
