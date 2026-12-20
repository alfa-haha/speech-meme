import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { TOOL_PAGES } from '@/lib/content/toolPages'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata, SITE_URL } from '@/lib/seo/pageMetadata'

const content = TOOL_PAGES['no-watermark-speech-bubble']

export const metadata: Metadata = createPageMetadata({
  title: content.seoTitle,
  description: content.metaDescription,
  path: content.canonicalPath,
})

export default function NoWatermarkSpeechBubblePage() {
  return (
    <ToolLandingPage
      pageUrl={`${SITE_URL}${content.canonicalPath}`}
      h1={content.h1}
      subtitle={content.subtitle}
      badge={content.badge}
      dropzoneHint={content.dropzoneHint}
      preset={PAGE_PRESETS['no-watermark-speech-bubble']}
      appName={content.appName}
      appDescription={content.appDescription}
      crossLinks={content.crossLinks}
      steps={content.steps}
      articleSections={content.articleSections}
      faqs={content.faqs}
    />
  )
}
