import type { Metadata } from 'next'

export const SITE_URL = 'https://speechmeme.org'
const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/brand/android-chrome-512x512.png`

type PageMetadataInput = {
  title: string
  description: string
  path: string
}

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  const canonicalUrl = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
  const socialTitle = path === '/' ? title : `${title} | SpeechMeme`

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalUrl,
      siteName: 'SpeechMeme',
      locale: 'en_US',
      type: 'website',
      images: [
        {
          url: DEFAULT_SOCIAL_IMAGE,
          width: 512,
          height: 512,
          alt: 'SpeechMeme Logo',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [DEFAULT_SOCIAL_IMAGE],
    },
  }
}
