import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ToolLandingPage from '@/components/landing/ToolLandingPage'
import { getTemplateBySlug, TEMPLATE_ENTRIES } from '@/lib/content/templates'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export function generateStaticParams() {
  return TEMPLATE_ENTRIES.map((tpl) => ({ slug: tpl.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const tpl = getTemplateBySlug(slug)
  if (!tpl) return {}

  return createPageMetadata({
    title: tpl.seoTitle,
    description: tpl.description,
    path: `/templates/${tpl.slug}/`,
    ogImage: tpl.previewImg,
  })
}

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const tpl = getTemplateBySlug(slug)
  if (!tpl) {
    notFound()
  }

  const otherTemplates = TEMPLATE_ENTRIES.filter((item) => item.slug !== tpl.slug)
    .slice(0, 3)
    .map((item) => ({
      href: `/templates/${item.slug}/`,
      title: `${item.title} Template`,
      description: item.microCopy,
    }))

  const crossLinks = [
    ...otherTemplates,
    {
      href: '/templates/',
      title: 'All Meme Templates',
      description: 'Browse all reaction, dialogue, animated GIF, and transparent sticker templates.',
    },
    {
      href: '/speech-bubble-png/',
      title: '84+ Transparent PNGs',
      description: 'Download blank transparent speech bubble PNG overlays or customize inline.',
    },
    {
      href: '/discord-speech-bubble-maker/',
      title: 'Discord Speech Bubble Maker',
      description: 'Create transparent top cutouts and favorite-ready Discord GIFs.',
    },
  ]

  return (
    <ToolLandingPage
      pageUrl={`https://speechmeme.org/templates/${tpl.slug}/`}
      h1={`${tpl.title} Speech Bubble Template`}
      subtitle={tpl.microCopy}
      preset={tpl.preset}
      appName={`SpeechMeme — ${tpl.title} Template`}
      appDescription={tpl.description}
      crossLinks={crossLinks}
      steps={[
        {
          title: 'Edit the Preloaded Bubble Text',
          description:
            'Double-click any bubble directly in the studio above to type your own joke, reply, or punchline.',
        },
        {
          title: 'Adjust Style, Font & Tail Direction',
          description:
            'Drag the blue dot 360° toward the speaker, switch bubble themes, or add up to 4 bubbles.',
        },
        {
          title: 'Export Clean PNG or Discord GIF',
          description:
            'Download a watermark-free 2x PNG, copy straight to clipboard, or export a Discord-ready GIF.',
        },
      ]}
      articleSections={[
        {
          heading: `Best ways to use the ${tpl.title} template`,
          paragraphs: [
            `${tpl.description} Ideal use cases include: ${tpl.useCases.join(', ')}.`,
            'All edits stay private inside your browser, and you can also swap the background image anytime by dragging in a photo or pressing Ctrl+V.',
          ],
        },
      ]}
      faqs={tpl.faqs}
    />
  )
}
