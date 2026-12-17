import type { Metadata } from 'next'
import PngCategoryPage from '@/components/bubbles/PngCategoryPage'
import { BUBBLE_PNG_CATALOG } from '@/lib/bubbles/catalog'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Speech Bubble PNG — 84+ Free Transparent Bubbles',
  description:
    'Download 84+ transparent background speech bubble PNGs free with no signup. Click Edit Text / Tail on any PNG to type captions or flip tails online.',
  path: '/speech-bubble-png/',
})

export default function SpeechBubblePngPage() {
  return (
    <PngCategoryPage
      pageUrl="https://speechmeme.org/speech-bubble-png/"
      h1="Transparent Speech Bubble PNG Library (84+)"
      subtitle="Grab 1-click alpha-transparent speech bubble PNGs with zero login — or click Edit Text / Tail to customize captions and tail angles before downloading."
      activeCategorySlug="/speech-bubble-png/"
      assets={BUBBLE_PNG_CATALOG}
      showAllStylesFilter
      introTitle="Why SpeechMeme beats static clipart stock sites"
      introParagraphs={[
        'Traditional stock sites force you to create an account or solve captchas just to download a rigid speech bubble PNG whose tail points the wrong direction. SpeechMeme gives you 84 pre-rendered 512px transparent PNGs ready for instant 1-click download.',
        'Even better: every card includes an Edit Text / Tail button that opens a blank transparent studio pre-loaded with that exact bubble shape—letting you type your own text, change font or stroke weight, flip the tail 360 degrees, and download a 2x transparent PNG sticker.',
      ]}
      faqs={[
        {
          question: 'Do these speech bubble PNGs have a true transparent background?',
          answer:
            'Yes. Every file is exported as a 32-bit RGBA PNG with clean alpha transparency around the bubble and tail—no fake checkerboard pixels baked into the image.',
        },
        {
          question: 'Can I type custom text inside a PNG before downloading?',
          answer:
            'Yes. Click Edit Text / Tail on any card to open the built-in studio, double-click to type, drag the blue tail dot, and export your customized transparent PNG.',
        },
        {
          question: 'Do I need to sign up or attribute to download?',
          answer:
            'No signup or login is required, and all downloads are 100% watermark-free.',
        },
      ]}
    />
  )
}
