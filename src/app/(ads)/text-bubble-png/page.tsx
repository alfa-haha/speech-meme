import type { Metadata } from 'next'
import PngCategoryPage from '@/components/bubbles/PngCategoryPage'
import { getBubbleAssetsByCategory } from '@/lib/bubbles/catalog'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Text Bubble PNG — Free Editable Transparent Bubbles',
  description:
    'Download transparent chat and pixel text bubble PNGs free with no login. Customize font, message text, and tail direction in one click.',
  path: '/text-bubble-png/',
})

export default function TextBubblePngPage() {
  const assets = getBubbleAssetsByCategory('text')
  return (
    <PngCategoryPage
      pageUrl="https://speechmeme.org/text-bubble-png/"
      h1="Text Bubble PNG & Chat Overlays"
      subtitle="Modern blue/white/dark chat bubbles and retro 8-bit pixel text boxes on transparent backgrounds — 1-click PNG download or inline text editing."
      activeCategorySlug="/text-bubble-png/"
      assets={assets}
      showAllStylesFilter
      introTitle="Clean text bubble PNGs ready for Reels, Figma, and presentations"
      introParagraphs={[
        'Text bubbles are essential overlays for short-form video creators, UI presenters, and meme makers. This collection pairs curved-tail messaging bubbles (Chat Blue, White, Dark) with stepped 8-bit pixel RPG boxes.',
        'Download empty PNG containers or click Edit Text / Tail on any item to bake crisp wrapped typography straight into a 2x transparent PNG.',
      ]}
      faqs={[
        {
          question: 'Can I customize the text inside these PNG bubbles?',
          answer:
            'Yes. Click Edit Text / Tail on any card to open the transparent studio, type your custom copy, pick Clean, Comic, Meme, or Manga font, and download immediately.',
        },
        {
          question: 'Are blue chat bubble PNGs available in both left and right tails?',
          answer:
            'Yes. Both bottom-left/left-side and bottom-right/right-side chat bubble PNGs are included for two-person conversations.',
        },
      ]}
    />
  )
}
