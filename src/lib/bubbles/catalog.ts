import rawCatalog from './generatedCatalog.json'
import type { BubbleStyleId, PagePresetConfig } from '@/lib/studio/types'

export type BubblePngCategory = 'speech' | 'thought' | 'text' | 'manga'

export interface BubblePngAsset {
  id: string
  title: string
  alt: string
  category: BubblePngCategory
  style: BubbleStyleId
  tailDirection: string
  tailLabel: string
  tailTip: { x: number; y: number }
  showTail: boolean
  themeId: string
  themeLabel: string
  bgColor: string
  textColor: string
  borderColor: string
  fillOpacity: number
  strokeWidth: 2 | 4 | 6
  png512: string
  png1024?: string
  bytes512: number
  featuredSlug?: string
}

export interface FeaturedBubblePageMeta {
  slug: string
  assetId: string
  title: string
  description: string
  h1: string
  subtitle: string
  bestFor: string[]
  specsSummary: string
  faqs: Array<{ question: string; answer: string }>
}

export const BUBBLE_PNG_CATALOG: BubblePngAsset[] = (
  rawCatalog as Array<Omit<BubblePngAsset, 'strokeWidth'> & { strokeWidth: number }>
).map((item) => ({
  ...item,
  strokeWidth: item.strokeWidth <= 3 ? 2 : item.strokeWidth >= 6 ? 6 : 4,
}))

export const FEATURED_BUBBLE_PAGES: FeaturedBubblePageMeta[] = [
  {
    slug: 'blank-classic-speech-bubble-png',
    assetId: 'classic-bl-white',
    title: 'Blank Classic Speech Bubble PNG — Transparent Download',
    description:
      'Download a clean blank classic speech bubble PNG with transparent background (512px & 1024px) or edit text and flip the tail online.',
    h1: 'Blank Classic Speech Bubble PNG',
    subtitle:
      'Crisp white rounded speech bubble with black ink border and bottom-left tail on a true alpha-transparent background.',
    bestFor: ['CapCut & Premiere overlays', 'Figma & Canva mockups', 'YouTube thumbnails', 'Google Slides & PowerPoint'],
    specsSummary: 'True 32-bit RGBA alpha transparency · 512×512 & 1024×1024 PNG · Zero watermark.',
    faqs: [
      {
        question: 'Is this blank speech bubble PNG truly transparent?',
        answer: 'Yes. The exterior around the rounded bubble and tail uses full alpha transparency so it drops cleanly over any photo or video timeline.',
      },
      {
        question: 'Can I type custom text inside this PNG before downloading?',
        answer: 'Yes. Use the built-in mini studio below to double-click, write your own caption, drag the tail, and export a fresh 2x transparent PNG.',
      },
      {
        question: 'Do I need an account for the 1024px high-res file?',
        answer: 'No. Both 512px and 1024px PNG files download in 1 click with no login required.',
      },
    ],
  },
  {
    slug: 'classic-speech-bubble-right-png',
    assetId: 'classic-br-white',
    title: 'Speech Bubble PNG Right Tail — Transparent Clipart',
    description:
      'Download a right-pointing classic speech bubble PNG with transparent background, or customize text and font size directly in your browser.',
    h1: 'Speech Bubble PNG (Right Tail)',
    subtitle:
      'Classic rounded speech bubble pointing bottom-right — built for right-side speakers, two-person replies, and clean sticker packs.',
    bestFor: ['Two-person dialogue overlays', 'Right-side speaker callouts', 'Social graphics', 'Presentation callouts'],
    specsSummary: 'Right-pointing tail · 512×512 & 1024×1024 RGBA transparent PNG · No watermark.',
    faqs: [
      {
        question: 'Can I flip this right-tail PNG to point left or upward?',
        answer: 'Yes. Drag the blue dot handle in the studio below or click Flip to mirror the tail direction instantaneously.',
      },
      {
        question: 'Does this speech bubble clipart work in Canva and CapCut?',
        answer: 'Yes. Standard transparent PNG files import cleanly into Canva, CapCut, Premiere Pro, Photoshop, and PowerPoint.',
      },
      {
        question: 'Is commercial or personal project use restricted by a watermark?',
        answer: 'There is zero watermark on any download. Ensure any third-party photos you combine it with are cleared for your use.',
      },
    ],
  },
  {
    slug: 'thought-bubble-cloud-png',
    assetId: 'thought-bl-white',
    title: 'Thought Bubble PNG — Free Transparent Cloud Clipart',
    description:
      'Free transparent thought bubble PNG with fluffy cloud outline and 3 trailing dots. Download 512px/1024px or type custom text online.',
    h1: 'Thought Bubble Cloud PNG',
    subtitle:
      'Classic scalloped thinking cloud with 3 proportional trailing dots on a transparent background — ready to download or customize.',
    bestFor: ['Pet & animal memes', 'Inner monologue captions', 'Storyboard mockups', 'Comic strips'],
    specsSummary: 'Scalloped cloud + 3 dots · 512×512 & 1024×1024 transparent PNG · Free.',
    faqs: [
      {
        question: 'Are the three trailing dots part of the transparent PNG?',
        answer: 'Yes. Both the main cloud and all three trailing dots are crisp vector-rendered shapes on a transparent alpha background.',
      },
      {
        question: 'Can I add text inside the thought bubble before exporting?',
        answer: 'Yes. Double-click the cloud inside the editor below to type text and download a tightly cropped transparent PNG.',
      },
      {
        question: 'Can I aim the thinking dots toward the top or right instead?',
        answer: 'Yes. Drag the blue tail handle 360 degrees in the editor below to reposition the dots in any direction.',
      },
    ],
  },
  {
    slug: 'thought-bubble-right-png',
    assetId: 'thought-br-white',
    title: 'Thought Bubble Right Tail PNG — Transparent Overlay',
    description:
      'Download a right-pointing transparent thought bubble PNG or customize text, font, and border weight in seconds without signing up.',
    h1: 'Thought Bubble PNG (Right Tail)',
    subtitle:
      'Right-pointing fluffy cloud thinking bubble with 3 trailing dots for right-side thinkers and comic dialogue.',
    bestFor: ['Comic dialogue layouts', 'Slide annotations', 'YouTube reaction edits', 'Classroom worksheets'],
    specsSummary: 'Bottom-right 3-dot trail · 512×512 & 1024×1024 RGBA PNG · Zero watermark.',
    faqs: [
      {
        question: 'Why choose a pre-rendered PNG vs editing inline?',
        answer: 'Use the 1-click download buttons when you want an empty clipart overlay right away, or edit inline below when you want crisp baked-in text.',
      },
      {
        question: 'What background color does the file have?',
        answer: 'None—100% alpha transparent outside the white cloud and dots.',
      },
      {
        question: 'Can I change the cloud color to yellow or dark mode?',
        answer: 'Yes. Pick any of the 5 color swatches in the studio below and export a custom PNG immediately.',
      },
    ],
  },
  {
    slug: 'shout-bubble-png',
    assetId: 'shout-bl-yellow',
    title: 'Shout Bubble PNG — Spiky Comic Burst Transparent',
    description:
      'Free spiky yellow shout speech bubble PNG on a transparent background. Ideal for hype reactions, gaming thumbnails, and comic punchlines.',
    h1: 'Spiky Shout Bubble PNG',
    subtitle:
      'High-energy 14-point yellow comic explosion bubble with bold dark ink stroke on a transparent background.',
    bestFor: ['Gaming YouTube thumbnails', 'Hype & surprise memes', 'Comic action panels', 'Short-form video callouts'],
    specsSummary: '14-point spiky burst · Yellow fill · 512px & 1024px transparent PNG.',
    faqs: [
      {
        question: 'Can I switch the shout bubble from yellow back to white?',
        answer: 'Yes. Click the white swatch in the studio below to customize fill color and export your own variant.',
      },
      {
        question: 'Does the 1024px version keep sharp spiky corners?',
        answer: 'Yes. It is rasterized directly from vector geometry at 1024×1024 resolution.',
      },
      {
        question: 'Can I add bold uppercase text inside the burst?',
        answer: 'Yes. Double-click the burst below, type in Meme or Manga font, and download immediately.',
      },
    ],
  },
  {
    slug: 'manga-speech-bubble-png',
    assetId: 'manga-bl-white',
    title: 'Manga Speech Bubble PNG — Free Transparent Panel',
    description:
      'Download a crisp transparent manga speech bubble PNG with sharp panel corners and bold ink border, or customize anime dialogue online.',
    h1: 'Manga Speech Bubble PNG',
    subtitle:
      'Sharp-cornered manga dialogue frame with heavy ink border and crisp bottom-left tail on a transparent background.',
    bestFor: ['Manga scanlation & memes', 'Anime edit overlays', 'Webtoon prototyping', 'Comic parodies'],
    specsSummary: 'Heavy 7px ink border · Sharp corners · 512px & 1024px RGBA PNG.',
    faqs: [
      {
        question: 'What makes a manga bubble different from a classic meme bubble?',
        answer: 'Manga bubbles use tight, angular corners and thicker ink strokes rather than wide pill-like curves.',
      },
      {
        question: 'Can I resize the box taller for vertical manga lines?',
        answer: 'Yes. Drag any corner handle in the embedded editor below to stretch the box vertically or horizontally.',
      },
      {
        question: 'Can I download without adding text?',
        answer: 'Yes. Click either 512px or 1024px download button above for an empty transparent PNG.',
      },
    ],
  },
  {
    slug: 'anime-scream-bubble-png',
    assetId: 'shout-br-white',
    title: 'Anime Scream Bubble PNG — Transparent Explosion Box',
    description:
      'Download a spiky white anime scream speech bubble PNG with transparent background (512px & 1024px), ready for edits and overlays.',
    h1: 'Anime Scream Bubble PNG',
    subtitle:
      'Jagged white burst speech bubble pointing bottom-right — built for shocked anime scenes, gaming clips, and loud comic moments.',
    bestFor: ['Anime AMV & meme edits', 'Shocked reaction images', 'Discord sticker packs', 'Twitch stream alerts'],
    specsSummary: 'White spiky burst · Bottom-right spike · 512px & 1024px transparent PNG.',
    faqs: [
      {
        question: 'Does this work well on dark anime or video backgrounds?',
        answer: 'Yes. The crisp white fill and dark outline stand out clearly against dark or busy video frames.',
      },
      {
        question: 'Can I move the longest spike to point left or up?',
        answer: 'Yes. Drag the blue dot handle in the editor below and the closest spike stretches dynamically toward your target.',
      },
      {
        question: 'Is signup required to download the 1024px PNG?',
        answer: 'No. Every asset downloads freely with zero registration.',
      },
    ],
  },
  {
    slug: 'whisper-dashed-bubble-png',
    assetId: 'whisper-bl-white',
    title: 'Whisper Speech Bubble PNG — Dashed Transparent Clipart',
    description:
      'Free transparent whisper speech bubble PNG with dashed outline. Download blank PNG clipart or add quiet comic asides online.',
    h1: 'Whisper Dashed Speech Bubble PNG',
    subtitle:
      'Dashed-border speech bubble for quiet whispers, awkward asides, and understated comic punchlines.',
    bestFor: ['Sarcastic comic asides', 'Whisper dialogue', 'Storyboarding', 'Clean UI annotations'],
    specsSummary: 'Dashed vector stroke · 512×512 & 1024×1024 transparent PNG.',
    faqs: [
      {
        question: 'What does a dashed speech bubble represent in comics?',
        answer: 'Dashed borders universally signal whispering, quiet muttering, or low-volume asides.',
      },
      {
        question: 'Is the area between dashes transparent?',
        answer: 'Yes. The gaps around the dashed border show true alpha transparency.',
      },
      {
        question: 'Can I add small italic-style text inside before exporting?',
        answer: 'Yes. Double-click the bubble below, adjust the font size slider, and export PNG.',
      },
    ],
  },
  {
    slug: 'blue-chat-bubble-png',
    assetId: 'chat-blue-bl-blue',
    title: 'Blue Chat Bubble PNG — Transparent Messaging Sticker',
    description:
      'Download a clean blue chat speech bubble PNG with transparent background, or type custom message text and export instantly.',
    h1: 'Blue Chat Bubble PNG',
    subtitle:
      'Modern curved-tail blue messaging bubble with white text preset on an alpha-transparent background.',
    bestFor: ['Fake chat overlay graphics', 'Social media Reels & Shorts', 'UI presentation callouts', 'Meme replies'],
    specsSummary: 'Vibrant blue fill · Curved corner tail · 512px & 1024px transparent PNG.',
    faqs: [
      {
        question: 'What text color pairs best with the blue chat bubble?',
        answer: 'Crisp white text is pre-selected in the editor below for maximum readability.',
      },
      {
        question: 'Can I export a gray or dark reply bubble alongside it?',
        answer: 'Yes. Click + Add Bubble in the studio below and switch its theme to White or Dark.',
      },
      {
        question: 'Are there any watermarks on the chat bubble PNG?',
        answer: 'None—100% watermark-free.',
      },
    ],
  },
  {
    slug: 'pixel-speech-bubble-png',
    assetId: 'pixel-bl-white',
    title: 'Pixel Speech Bubble PNG — 8-Bit Transparent Box',
    description:
      'Free 8-bit retro pixel speech bubble PNG with transparent background. Download 512px/1024px or type retro RPG dialogue online.',
    h1: 'Pixel Speech Bubble PNG',
    subtitle:
      'Authentic stepped 8-bit RPG dialogue box with pixelated tail on a transparent background.',
    bestFor: ['Indie game mockups', 'Retro gaming thumbnails', 'Discord gaming stickers', 'Twitch overlays'],
    specsSummary: 'Stepped pixel corners · 512×512 & 1024×1024 transparent PNG.',
    faqs: [
      {
        question: 'Are the corners anti-aliased or crisp stepped pixel edges?',
        answer: 'The stepped pixel geometry uses pure horizontal and vertical segments for authentic 8-bit proportions.',
      },
      {
        question: 'Can I switch the pixel box to a dark RPG theme?',
        answer: 'Yes. Pick the Dark theme swatch in the studio below and download your custom PNG.',
      },
      {
        question: 'Can I drop this onto a gaming GIF?',
        answer: 'Yes. Upload a GIF inside the studio below and export with Export Discord GIF.',
      },
    ],
  },
  {
    slug: 'dark-mode-speech-bubble-png',
    assetId: 'classic-bl-dark',
    title: 'Dark Mode Speech Bubble PNG — Black Transparent Box',
    description:
      'Download a sleek dark-mode black speech bubble PNG with crisp white outline and transparent background, or type white text online.',
    h1: 'Dark Mode Speech Bubble PNG',
    subtitle:
      'Charcoal-black speech bubble with crisp white border designed for dark-mode memes, Discord, and modern video overlays.',
    bestFor: ['Discord dark-mode memes', 'Dark-theme thumbnails', 'Night-mode UI callouts', 'Gaming edits'],
    specsSummary: 'Dark charcoal fill + white border · 512px & 1024px transparent PNG.',
    faqs: [
      {
        question: 'Why use a dark-mode speech bubble PNG?',
        answer: 'Dark bubbles blend naturally with dark UI screenshots and neon gaming visuals while keeping white text sharp.',
      },
      {
        question: 'Does the white border stand out on black backgrounds?',
        answer: 'Yes. The crisp white outline separates the bubble cleanly even on pitch-black backgrounds.',
      },
      {
        question: 'Can I type white meme text inside before downloading?',
        answer: 'Yes. Double-click the bubble in the studio below—white text is already pre-configured.',
      },
    ],
  },
  {
    slug: 'transparent-outline-bubble-png',
    assetId: 'classic-bl-clear',
    title: 'Empty Outline Speech Bubble PNG — Transparent Inside',
    description:
      'Download an outline-only transparent speech bubble PNG (transparent inside and out), or customize stroke width and text online.',
    h1: 'Transparent Outline Speech Bubble PNG',
    subtitle:
      'See-through speech bubble outline with semi-clear interior and bold border — perfect for subtle photo overlays.',
    bestFor: ['Translucent photo overlays', 'Minimalist design mockups', 'Light watermark-free frames', 'Video callouts'],
    specsSummary: 'See-through interior + bold border · 512px & 1024px RGBA PNG.',
    faqs: [
      {
        question: 'Is the inside of this speech bubble transparent too?',
        answer: 'Yes. Unlike opaque white clipart, this variant keeps the interior translucent so underlying photo details show through.',
      },
      {
        question: 'Can I make the border thicker or thinner?',
        answer: 'Yes. Click Thin, Med, or Bold in the Stroke controls below and export a custom PNG.',
      },
      {
        question: 'Can I add text inside a transparent outline bubble?',
        answer: 'Yes. Double-click inside the bubble below to add custom text before exporting.',
      },
    ],
  },
]

export function getBubbleAssetsByCategory(category: BubblePngCategory): BubblePngAsset[] {
  return BUBBLE_PNG_CATALOG.filter((item) => item.category === category)
}

export function getFeaturedBubblePage(slug: string): {
  meta: FeaturedBubblePageMeta
  asset: BubblePngAsset
} | null {
  const meta = FEATURED_BUBBLE_PAGES.find((p) => p.slug === slug)
  if (!meta) return null
  const asset = BUBBLE_PNG_CATALOG.find((item) => item.id === meta.assetId)
  if (!asset) return null
  return { meta, asset }
}

export function bubbleAssetToPreset(asset: BubblePngAsset): PagePresetConfig {
  return {
    slug: `png-${asset.id}`,
    defaultMode: 'free-bubbles',
    defaultMediaKind: 'transparent',
    defaultBgImage: null,
    defaultBubbleStyle: asset.style,
    initialBubbles: [
      {
        style: asset.style,
        text: 'Your text here!',
        x: 50,
        y: 42,
        width: 56,
        height: 30,
        tailTip: asset.tailTip,
        showTail: asset.showTail,
        font:
          asset.style === 'manga'
            ? 'manga'
            : asset.style === 'pixel'
              ? 'pixel'
              : asset.style === 'chat-blue'
                ? 'clean'
                : 'comic',
        fontSize: 30,
        bgColor: asset.themeId === 'clear' ? 'rgba(255, 255, 255, 0.2)' : asset.bgColor,
        textColor: asset.textColor,
        borderColor: asset.borderColor,
        strokeWidth: asset.strokeWidth,
        opacity: 1,
      },
    ],
    highlightedStyles: [asset.style, 'classic', 'thought', 'manga'],
    primaryExport: 'png',
  }
}
