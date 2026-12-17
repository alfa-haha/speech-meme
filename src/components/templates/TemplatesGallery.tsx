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
                'inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-sm transition-all cursor-pointer ' +
                (isActive
                  ? 'border-2 border-[#0B0C10] bg-[var(--cta-lime)] text-[#0B0C10] font-bold shadow-[0_2px_0_#0B0C10]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--stage-ring)] hover:text-[var(--text-primary)] font-semibold')
              }
            >
              {category.label}
            </button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleTemplates.map((tpl) => (
          <article key={tpl.slug} className="zine-card flex h-full flex-col gap-4 p-4">
            <div className="rounded-xl border-2 border-[var(--stage-ring)] bg-[var(--stage-velvet)] p-3">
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
                        ? 'inline-flex items-center rounded-md border border-[#0B0C10] bg-[var(--cta-lime)] px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#0B0C10]'
                        : 'inline-flex items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-tray)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[var(--text-secondary)]'
                    }
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h2 className="font-display text-base font-extrabold text-[var(--text-primary)]">
                {tpl.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{tpl.microCopy}</p>
            </div>
            <Link
              href={`/templates/${tpl.slug}/`}
              className="btn-arcade-secondary mt-auto h-10 w-full text-sm"
            >
              Remix Template
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
