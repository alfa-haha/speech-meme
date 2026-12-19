import type { Metadata } from 'next'

export const SITE_URL = 'https://speechmeme.org'
const DEFAULT_SOCIAL_IMAGE = `${SITE_URL}/brand/og-default.png`

export type PageMetadataInput = {
  title: string
  description: string
  path: string
  lang?: 'en' | 'es'
  ogImage?: string
  alternatesLanguages?: Record<string, string>
}

export function createPageMetadata({
  title,
  description,
  path,
  lang = 'en',
  ogImage,
  alternatesLanguages,
}: PageMetadataInput): Metadata {
  const canonicalUrl = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`
  const isCustomImage = Boolean(ogImage)
  const socialImageUrl = ogImage
    ? ogImage.startsWith('http')
      ? ogImage
      : `${SITE_URL}${ogImage}`
    : DEFAULT_SOCIAL_IMAGE
  const locale = lang === 'es' ? 'es_MX' : 'en_US'
  const ogImageEntry = isCustomImage
    ? { url: socialImageUrl, alt: title }
    : { url: socialImageUrl, width: 1200, height: 630, alt: title }

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: path,
      ...(alternatesLanguages ? { languages: alternatesLanguages } : {}),
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'SpeechMeme',
      locale,
      type: 'website',
      images: [ogImageEntry],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [socialImageUrl],
    },
  }
}
