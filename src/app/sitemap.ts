import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo/pageMetadata'
import { FEATURED_BUBBLE_PAGES } from '@/lib/bubbles/catalog'
import { TEMPLATE_ENTRIES } from '@/lib/content/templates'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/discord-speech-bubble-maker/`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/thought-bubble-generator/`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/manga-speech-bubble-generator/`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/text-bubble-generator/`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/speech-bubble-gif-maker/`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/comic-speech-bubble-maker/`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/chat-bubble-generator/`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/pixel-speech-bubble-generator/`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/bottom-speech-bubble-maker/`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/add-speech-bubble-to-image/`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/transparent-speech-bubble-png/`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/no-watermark-speech-bubble/`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/speech-bubble-generator/`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/speech-bubble-png/`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/thought-bubble-png/`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/text-bubble-png/`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/manga-speech-bubble-png/`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/templates/`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/about/`, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${SITE_URL}/changelog/`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${SITE_URL}/privacy/`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/terms/`, changeFrequency: 'yearly', priority: 0.3 },
  ]

  const bubblePages: MetadataRoute.Sitemap = FEATURED_BUBBLE_PAGES.map((item) => ({
    url: `${SITE_URL}/bubbles/${item.slug}/`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const templatePages: MetadataRoute.Sitemap = TEMPLATE_ENTRIES.map((tpl) => ({
    url: `${SITE_URL}/templates/${tpl.slug}/`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  return [...staticPages, ...bubblePages, ...templatePages]
}
