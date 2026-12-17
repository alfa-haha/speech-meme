import type { Metadata } from 'next'
import PngCategoryPage from '@/components/bubbles/PngCategoryPage'
import { getBubbleAssetsByCategory } from '@/lib/bubbles/catalog'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Manga Speech Bubble PNG — Free Anime Transparent Pack',
  description:
    'Download transparent manga speech bubble PNGs and spiky anime shout bursts. Edit manga lines or flip tails online with zero watermark.',
  path: '/manga-speech-bubble-png/',
})

export default function MangaSpeechBubblePngPage() {
  const assets = getBubbleAssetsByCategory('manga')
  return (
    <PngCategoryPage
      pageUrl="https://speechmeme.org/manga-speech-bubble-png/"
      h1="Manga & Anime Speech Bubble PNG Pack"
      subtitle="Sharp comic panel speech bubbles and 14-point spiky shout bursts with transparent backgrounds — ready for anime edits, thumbnails, and memes."
      activeCategorySlug="/manga-speech-bubble-png/"
      assets={assets}
      showAllStylesFilter
      introTitle="Vector-sharp manga panels and spiky anime scream PNGs"
      introParagraphs={[
        'Anime edits and manga parodies look authentic only when bubble borders carry heavy ink weight and sharp corners. Here you can grab pre-rendered 512px transparent Manga boxes and Shout bursts without any background halo.',
        'Need vertical dialogue or yellow comic emphasis? Click Edit Text / Tail to resize the bubble dimensions, type your line, and export a fresh 2x transparent PNG.',
      ]}
      faqs={[
        {
          question: 'Can I resize manga bubbles taller before downloading?',
          answer:
            'Yes. Click Edit Text / Tail on any manga PNG, drag any corner handle to make the box vertical or wide, and export a tightly cropped transparent PNG.',
        },
        {
          question: 'Do the spiky shout bursts have transparent backgrounds?',
          answer:
            'Yes. All areas outside the spiky ink outline are 100% alpha transparent.',
        },
      ]}
    />
  )
}
