import Link from 'next/link'
import { compactFaqItems, type FaqItem } from '@/lib/content/siteFaq'

interface LandingPageTemplateProps {
  title: string
  intro: string
  faqs?: FaqItem[]
}

const steps = [
  {
    step: 'Step 1',
    title: 'Upload Image',
    description: 'Drop in a JPG, PNG, or WEBP image to start editing.',
  },
  {
    step: 'Step 2',
    title: 'Add Speech Bubble Text',
    description: 'Choose a bubble style, type your text, and position it in seconds.',
  },
  {
    step: 'Step 3',
    title: 'Export Transparent PNG',
    description: 'Download your result as a clean PNG ready for sharing.',
  },
]

const valuePills = ['Free', 'No watermark', 'Private', 'Transparent PNG']

export default function LandingPageTemplate({
  title,
  intro,
  faqs = compactFaqItems,
}: LandingPageTemplateProps) {
  return (
    <div className="container-site py-16 space-y-14">
      <header className="max-w-3xl space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text">{title}</h1>
        <p className="text-lg text-gray-text leading-relaxed">{intro}</p>
      </header>

      <section className="space-y-5">
        <h2 className="text-2xl md:text-3xl font-bold text-light-text">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((item) => (
            <article key={item.title} className="card-primary h-full">
              <p className="text-sm font-semibold text-primary mb-2">{item.step}</p>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-text">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="card-primary space-y-5">
        <h2 className="text-2xl font-bold text-light-text">Why Creators Use SpeechMeme</h2>
        <p className="text-gray-text">Fast meme editing with no account and no watermark.</p>
        <div className="flex flex-wrap gap-3">
          {valuePills.map((pill) => (
            <span
              key={pill}
              className="inline-flex items-center rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
            >
              {pill}
            </span>
          ))}
        </div>
        <Link href="/editor" className="btn-primary">
          Open Editor
        </Link>
      </section>

      <section className="space-y-5 max-w-4xl">
        <h2 className="text-2xl md:text-3xl font-bold text-light-text">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <article key={faq.question} className="card-primary">
              <h3 className="text-lg font-semibold text-primary mb-2">{faq.question}</h3>
              <p className="text-gray-text leading-relaxed">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

