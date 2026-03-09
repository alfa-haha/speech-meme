import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Privacy Policy',
  description: 'Understand how SpeechMeme handles your images and data.',
  path: '/privacy/',
})

import JsonLd from '@/components/seo/JsonLd'

export default function PrivacyPage() {
  return (
    <div className="container-site py-16">
      <JsonLd
        id="ld-breadcrumb-privacy"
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
              name: 'Privacy',
              item: 'https://speechmeme.org/privacy/',
            },
          ],
        }}
      />
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold gradient-text">Privacy Policy</h1>
        <p className="text-gray-text leading-relaxed">
          SpeechMeme processes all editing actions locally in your browser. Images never leave your
          device and we do not store the text you type into speech bubbles. LocalStorage is only used to
          remember your preferred bubble and text settings for convenience.
        </p>
        <p className="text-gray-text leading-relaxed">
          If you choose to download or copy a generated image, it is saved only to your device or clipboard.
          When visiting external gallery links referenced from SpeechMeme, please refer to the respective
          service policies. For any privacy-related questions contact us at contact@speechmeme.org.
        </p>
      </div>
    </div>
  )
}
