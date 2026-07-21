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
          SpeechMeme processes image editing and caption content locally in your browser. Images and the
          text you add to speech bubbles are not uploaded to SpeechMeme servers during the editing
          workflow. If you download or copy a generated image, it is saved only to your device or
          clipboard.
        </p>
        <p className="text-gray-text leading-relaxed">
          SpeechMeme uses browser storage to remember editor preferences and limited interface state. We
          also use analytics services to understand visits and product usage. These services may process
          device, browser, approximate location, referral, and interaction information according to their
          own policies.
        </p>
        <p className="text-gray-text leading-relaxed">
          We use Google AdSense to fund the free service. Google and its advertising partners may use
          cookies, local storage, or similar technologies to deliver, measure, and personalize ads where
          permitted. Visitors in regions where consent is required will be offered advertising and privacy
          choices through a consent message. You can revisit available privacy choices through that
          message and your browser settings.
        </p>
        <p className="text-gray-text leading-relaxed">
          External gallery or support links are governed by the policies of their respective services. For
          privacy-related questions, contact us at contact@speechmeme.org.
        </p>
      </div>
    </div>
  )
}
