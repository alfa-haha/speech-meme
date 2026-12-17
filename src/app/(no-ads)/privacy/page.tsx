import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Privacy Policy — SpeechMeme',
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
      <div className="zine-card max-w-3xl mx-auto p-6 sm:p-10 space-y-6">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] inline-block pb-1 border-b-4 border-[var(--cta-lime)]">
            Privacy Policy
          </h1>
          <p className="mt-3 font-mono text-xs font-semibold text-[var(--text-muted)]">
            Effective date: July 21, 2026
          </p>
        </div>

        <section className="space-y-2">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
            What we process locally
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            Your uploaded images and the text you add to speech bubbles are processed locally in your browser and are not uploaded to or stored on SpeechMeme servers. Generated results remain in your browser until you download or copy them to your device or clipboard.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
            Local storage
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            SpeechMeme uses browser storage only to remember editor preferences such as bubble styles, text settings, and limited interface state. You can remove these preferences by clearing site data in your browser.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
            Analytics
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            We may use Google Analytics, Microsoft Clarity, and—when ads are enabled—Google AdSense. These services may process device, browser, usage, cookie, IP address, and similar identifiers as described in their respective privacy policies. Google Analytics and Microsoft Clarity help us understand visits, device types, and interactions so we can improve SpeechMeme.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
            Advertising
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            Google and its partners may use cookies to serve and measure ads, including ads based on prior visits where permitted by law and your consent choices. AdSense advertising is not loaded on this Privacy Policy or in the editor workflow.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
            Your choices
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            Where required, you can accept, refuse, or manage consent through Google&apos;s consent message and revisit those settings through the Privacy Choices control in our Footer. You can also manage personalized advertising through{' '}
            <a className="font-semibold text-[var(--text-primary)] underline decoration-[var(--cta-lime)] decoration-2 underline-offset-4 hover:opacity-80" href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>
            {' '}and control cookies through your browser.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
            Contact and updates
          </h2>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            For privacy questions, email <a className="font-semibold text-[var(--text-primary)] underline decoration-[var(--cta-lime)] decoration-2 underline-offset-4 hover:opacity-80" href="mailto:hello@speechmeme.org">hello@speechmeme.org</a>. We may update this policy as the service or applicable requirements change. Material updates will be posted here with a revised effective date.
          </p>
        </section>
      </div>
    </div>
  )
}
