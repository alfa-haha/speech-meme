/* eslint-disable @next/next/no-head-element -- this component is the shared App Router root document */
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'
import BackToTop from '@/components/ui/BackToTop'
import JsonLd from '@/components/seo/JsonLd'
import Script from 'next/script'
import { Suspense } from 'react'
import GoogleAnalytics from '@/components/seo/GoogleAnalytics'
import GoogleAdSense from '@/components/seo/GoogleAdSense'
import GoogleConsentMessage from '@/components/privacy/GoogleConsentMessage'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const siteMetadata: Metadata = {
  metadataBase: new URL('https://speechmeme.org'),
  title: {
    default: 'SpeechMeme - Free Speech Bubble Meme Generator',
    template: '%s | SpeechMeme',
  },
  description:
    'Add speech bubbles and captions to any image, then export as transparent PNG or static GIF. Free, fast, private in-browser, and no watermark.',
  keywords:
    'speech bubble meme, meme generator, add text to pictures, Discord meme creator, speech meme generator',
  authors: [{ name: 'SpeechMeme' }],
  icons: {
    icon: [
      { url: '/brand/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/brand/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/brand/favicon.ico' },
    ],
    apple: '/brand/apple-touch-icon.png',
    shortcut: '/brand/favicon.ico',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-video-preview': -1,
      'max-snippet': -1,
    },
  },
}

export default function SiteDocument({
  children,
  adsenseClient = '',
  enableTracking = true,
}: {
  children: React.ReactNode
  adsenseClient?: string
  enableTracking?: boolean
}) {
  const GA_ID = enableTracking ? process.env.NEXT_PUBLIC_GA_ID : undefined
  const consentPublisherId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? ''

  return (
    <html lang="en">
      <head>
        {enableTracking ? (
          <>
            <link rel="preconnect" href="https://www.googletagmanager.com" />
            <link rel="preconnect" href="https://www.google-analytics.com" />
            <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
            <link rel="dns-prefetch" href="https://www.google-analytics.com" />
          </>
        ) : null}
        {adsenseClient ? (
          <meta name="google-adsense-account" content={adsenseClient} />
        ) : null}
        <GoogleConsentMessage publisherId={consentPublisherId} />
        <GoogleAdSense client={adsenseClient} />
        {enableTracking ? (
          <script
            type="text/javascript"
            dangerouslySetInnerHTML={{
              __html: `(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "vyi55a7swf");`,
            }}
          />
        ) : null}
        {GA_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="gtag-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                // Disable automatic page_view and track via client listener
                gtag('config', '${GA_ID}', { send_page_view: false });
              `}
            </Script>
          </>
        ) : null}
        <JsonLd
          id="ld-website"
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'SpeechMeme',
            url: 'https://speechmeme.org/',
            description:
              'Add speech bubbles and captions to any image. Export as transparent PNG or static GIF. Free, fast, no registration required.',
            inLanguage: 'en',
            publisher: {
              '@type': 'Organization',
              name: 'SpeechMeme',
              url: 'https://speechmeme.org/',
              logo: {
                '@type': 'ImageObject',
                url: 'https://speechmeme.org/brand/logo.png',
              },
            },
          }}
        />
        <JsonLd
          id="ld-webapp"
          data={{
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'SpeechMeme',
            url: 'https://speechmeme.org/',
            applicationCategory: 'MultimediaApplication',
            applicationSubCategory: 'ImageEditing',
            operatingSystem: 'Web',
            browserRequirements: 'Modern browser. Clipboard copy best on desktop.',
            description:
              'Free speech bubble editor with private in-browser editing. Export as transparent PNG or static GIF with no watermark. Static GIF export is single-frame only, and multi-frame animated GIF editing is not supported.',
            inLanguage: 'en',
            softwareVersion: '0.1.0',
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
              '15 bubble styles',
              '5 text presets',
              'Maximum 2 bubbles per image',
              'Copy PNG to clipboard on desktop browsers',
              'Static GIF export for Discord reuse',
              'Single-frame static GIF only',
              'Private in-browser editing',
              'No watermark',
              'Transparent PNG export',
              'Local settings auto-save',
            ],
            termsOfService: 'https://speechmeme.org/terms/',
            privacyPolicy: 'https://speechmeme.org/privacy/',
          }}
        />
      </head>
      <body className={inter.className}>
        {/* GA page view tracker for App Router navigation */}
        {GA_ID ? (
          <Suspense fallback={null}>
            <GoogleAnalytics />
          </Suspense>
        ) : null}
        <div className="min-h-screen flex flex-col bg-dark-bg text-light-text">
          <Header />
          <main className="flex-1 pt-16">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </div>
      </body>
    </html>
  )
}
