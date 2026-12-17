import type { Metadata } from 'next'
import PngCategoryPage from '@/components/bubbles/PngCategoryPage'
import { getBubbleAssetsByCategory } from '@/lib/bubbles/catalog'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Thought Bubble PNG — Free Transparent Cloud Overlays',
  description:
    'Download transparent background thought bubble PNGs with 3 trailing dots in multiple tail directions and colors. Edit text inline free, no signup.',
  path: '/thought-bubble-png/',
})

export default function ThoughtBubblePngPage() {
  const assets = getBubbleAssetsByCategory('thought')
  return (
    <PngCategoryPage
      pageUrl="https://speechmeme.org/thought-bubble-png/"
      h1="Thought Bubble PNG Library"
      subtitle="Transparent fluffy cloud thinking bubbles with 3 trailing dots in 5 directions and 4 color themes — download 1-click PNGs or customize text online."
      activeCategorySlug="/thought-bubble-png/"
      assets={assets}
      introTitle="Transparent cloud thought bubbles for memes, videos, and slides"
      introParagraphs={[
        'Whether you are making a pet reaction meme, annotating a presentation slide, or adding inner-monologue humor to a YouTube Short, clean transparent thought bubble PNGs save minutes of manual masking.',
        'Download blank white, dark-mode, yellow, or translucent outline clouds directly, or click Edit Text / Tail to type your thoughts inside the cloud before exporting.',
      ]}
      faqs={[
        {
          question: 'Are the three thinking dots included inside the transparent PNG?',
          answer:
            'Yes. Every thought bubble PNG includes both the scalloped cloud and all three trailing dots on a true alpha-transparent background.',
        },
        {
          question: 'Which tail directions are available for thought bubble PNGs?',
          answer:
            'Filter by Bottom-Left (BL), Bottom-Center (BC), Bottom-Right (BR), Top-Left (TL), or Top-Right (TR), or open Edit Text / Tail to drag the dots 360 degrees.',
        },
      ]}
    />
  )
}
