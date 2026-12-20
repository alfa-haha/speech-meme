/* eslint-disable @next/next/no-head-element -- this component is the shared App Router root document */
import type { Metadata } from 'next'
import {
  Anton,
  Bangers,
  Bricolage_Grotesque,
  Comic_Neue,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Press_Start_2P,
} from 'next/font/google'
import Header from '@/components/ui/Header'
import Footer from '@/components/ui/Footer'
import BackToTop from '@/components/ui/BackToTop'
import JsonLd from '@/components/seo/JsonLd'
import Script from 'next/script'
import { Suspense } from 'react'
import GoogleAnalytics from '@/components/seo/GoogleAnalytics'
import GoogleAdSense from '@/components/seo/GoogleAdSense'
import GoogleConsentMessage from '@/components/privacy/GoogleConsentMessage'
import { getAdSenseClient } from '@/lib/config/ads'

const displayFont = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['700', '800'],
  display: 'swap',
  variable: '--font-display',
})

const sansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-sans',
})

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['600', '700'],
  display: 'swap',
  variable: '--font-mono',
})

const memeFont = Anton({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  preload: false,
  variable: '--font-meme',
})

const comicFont = Comic_Neue({
  subsets: ['latin'],
  weight: ['400', '700'],
  display: 'swap',
  preload: false,
  variable: '--font-comic',
})

const mangaFont = Bangers({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  preload: false,
  variable: '--font-manga',
})

const pixelFont = Press_Start_2P({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  preload: false,
  variable: '--font-pixel',
})

export const siteMetadata: Metadata = {
  metadataBase: new URL('https://speechmeme.org'),
  title: 'Speech Bubble Meme Generator — Free Text, PNG & GIF',
  description:
    'Make speech bubble memes online free with no watermark. Create transparent Discord cutouts or add editable text bubbles to images and GIFs in your browser.',
  keywords:
    'speech bubble meme, meme generator, add text to pictures, Discord meme creator, speech meme generator',
  authors: [{ name: 'SpeechMeme' }],
  icons: {
    icon: [
      { url: '/brand/favicon.svg?v=2', type: 'image/svg+xml' },
      { url: '/brand/favicon-48x48.png?v=2', sizes: '48x48', type: 'image/png' },
      { url: '/brand/favicon-32x32.png?v=2', sizes: '32x32', type: 'image/png' },
      { url: '/brand/favicon-16x16.png?v=2', sizes: '16x16', type: 'image/png' },
      { url: '/brand/favicon.ico?v=2' },
    ],
    apple: '/brand/apple-touch-icon.png?v=2',
    shortcut: '/brand/favicon.ico?v=2',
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
  enableConsentMessage = false,
  lang = 'en',
}: {
  children: React.ReactNode
  adsenseClient?: string
  enableTracking?: boolean
  enableConsentMessage?: boolean
  lang?: 'en' | 'es'
}) {
  const GA_ID = enableTracking ? process.env.NEXT_PUBLIC_GA_ID : undefined
  const consentPublisherId = enableConsentMessage ? getAdSenseClient() : ''

  return (
    <html
      lang={lang}
      className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable} ${memeFont.variable} ${comicFont.variable} ${mangaFont.variable} ${pixelFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('speechmeme-theme');var m=window.matchMedia('(prefers-color-scheme: dark)').matches?'arcade':'paper';var t=(s==='paper'||s==='arcade')?s:m;document.documentElement.setAttribute('data-theme',t);document.documentElement.style.colorScheme=(t==='arcade'?'dark':'light');}catch(e){document.documentElement.setAttribute('data-theme','arcade');}})();`,
          }}
        />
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
              'Add speech bubbles and captions to any image. Export as transparent PNG or GIF. Free, fast, no registration required.',
            inLanguage: lang,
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
      </head>
      <body className="font-sans antialiased">
        {/* GA page view tracker for App Router navigation */}
        {GA_ID ? (
          <Suspense fallback={null}>
            <GoogleAnalytics />
          </Suspense>
        ) : null}
        <div className="min-h-screen flex flex-col bg-halftone-canvas text-[var(--text-primary)]">
          <Header lang={lang} />
          <main className="flex-1 pt-14">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </div>
      </body>
    </html>
  )
}
