import type { Metadata } from 'next'
import PngCategoryPage from '@/components/bubbles/PngCategoryPage'
import { BUBBLE_PNG_CATALOG } from '@/lib/bubbles/catalog'
import { LIBRARY_PAGES } from '@/lib/content/libraryPages'
import { createPageMetadata, SITE_URL } from '@/lib/seo/pageMetadata'

const content = LIBRARY_PAGES['speech-bubble-png']

export const metadata: Metadata = createPageMetadata({
  title: content.seoTitle,
  description: content.metaDescription,
  path: content.canonicalPath,
})

export default function SpeechBubblePngPage() {
  return (
    <PngCategoryPage
      pageUrl={`${SITE_URL}${content.canonicalPath}`}
      h1={content.h1}
      subtitle={content.subtitle}
      badge={content.badge}
      activeCategorySlug={content.canonicalPath}
      assets={BUBBLE_PNG_CATALOG}
      showAllStylesFilter
      introTitle={content.introTitle}
      introParagraphs={content.introParagraphs}
      steps={content.steps}
      faqs={content.faqs}
      crossLinks={content.crossLinks}
    />
  )
}
