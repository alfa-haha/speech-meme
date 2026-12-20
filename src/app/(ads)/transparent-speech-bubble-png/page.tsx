import type { Metadata } from 'next'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { TOOL_PAGES } from '@/lib/content/toolPages'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import { createPageMetadata, SITE_URL } from '@/lib/seo/pageMetadata'

const content = TOOL_PAGES['transparent-speech-bubble-png']

export const metadata: Metadata = createPageMetadata({
  title: content.seoTitle,
  description: content.metaDescription,
  path: content.canonicalPath,
})

export default function TransparentSpeechBubblePngPage() {
  return (
    <ToolLandingPage
      pageUrl={`${SITE_URL}${content.canonicalPath}`}
      h1={content.h1}
      subtitle={content.subtitle}
      badge={content.badge}
      dropzoneHint={content.dropzoneHint}
      preset={PAGE_PRESETS['transparent-speech-bubble-png']}
      appName={content.appName}
      appDescription={content.appDescription}
      crossLinks={content.crossLinks}
      steps={content.steps}
      articleSections={content.articleSections}
      faqs={content.faqs}
    />
  )
}
