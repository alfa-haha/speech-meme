'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  TEMPLATE_ENTRIES,
  templateCategoryOptions,
} from '@/lib/content/templates'
import type { ExampleCategoryOption } from '@/lib/content/examples'

export default function TemplatesGallery() {
  const [activeCategory, setActiveCategory] = useState<ExampleCategoryOption['id']>('all')

  const visibleTemplates =
    activeCategory === 'all'
      ? TEMPLATE_ENTRIES
      : TEMPLATE_ENTRIES.filter((tpl) => tpl.category === activeCategory)

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap gap-3" aria-label="Template categories">
        {templateCategoryOptions.map((category) => {
          const isActive = category.id === activeCategory
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category.id)}
              className={
                'inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-sm font-medium transition-colors ' +
                (isActive
                  ? 'border-primary/40 bg-primary/15 text-primary'
                  : 'border-white/10 bg-white/5 text-gray-text hover:border-primary/30 hover:text-light-text')
              }
            >
              {category.label}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleTemplates.map((tpl) => (
          <article key={tpl.slug} className="card-primary flex h-full flex-col gap-4 p-4">
            <div className="rounded-lg border border-white/10 bg-black/15 p-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tpl.previewImg}
                alt={`${tpl.title} speech bubble meme template`}
                width={512}
                height={512}
                className="aspect-square w-full rounded-md object-contain"
              />
            </div>
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                {tpl.tags.slice(0, 2).map((tag, index) => (
                  <span
                    key={`${tpl.slug}-${tag}`}
                    className={
                      index === 0
                        ? 'inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary'
                        : 'inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-text'
                    }
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="text-base font-semibold text-light-text">{tpl.title}</h2>
              <p className="text-sm leading-relaxed text-gray-text">{tpl.microCopy}</p>
            </div>
            <Link
              href={`/templates/${tpl.slug}/`}
              className="btn-secondary !min-h-0 !min-w-0 mt-auto h-10 w-full text-sm font-semibold"
            >
              Remix Template
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
