'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  buildExampleRemixHref,
  exampleCategoryOptions,
  exampleTemplates,
  type ExampleCategoryOption,
} from '@/lib/content/examples'

export default function ExamplesGallery() {
  const [activeCategory, setActiveCategory] = useState<ExampleCategoryOption['id']>('all')

  const visibleExamples =
    activeCategory === 'all'
      ? exampleTemplates
      : exampleTemplates.filter((example) => example.category === activeCategory)

  return (
    <section className="space-y-5">
      <div className="flex flex-wrap gap-3" aria-label="Example categories">
        {exampleCategoryOptions.map((category) => {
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
        {visibleExamples.map((example) => {
          const fallbackTag = example.primary_mode.slice(0, 1).toUpperCase() + example.primary_mode.slice(1)
          const candidateTags = example.tags.length > 0 ? example.tags : [fallbackTag]
          const displayTags: string[] = []
          const seen = new Set<string>()

          for (const tag of candidateTags) {
            const normalized = tag.trim().toLowerCase()
            if (!normalized || seen.has(normalized)) continue
            seen.add(normalized)
            displayTags.push(tag.trim())
            if (displayTags.length >= 2) break
          }

          return (
            <article key={example.example_id} className="card-primary flex h-full flex-col gap-4 p-4">
              <div className="rounded-lg border border-white/10 bg-black/10 p-3">
                <Image
                  src={example.preview_img}
                  alt={`${example.title} example thumbnail`}
                  width={512}
                  height={512}
                  className="h-auto w-full rounded-md"
                />
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  {displayTags.map((tag, index) => (
                    <span
                      key={`${example.example_id}-${tag}-${index}`}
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
                <h2 className="min-h-[48px] text-base font-semibold text-light-text">{example.title}</h2>
                <p className="text-sm leading-relaxed text-gray-text">{example.micro_copy}</p>
              </div>
              <Link href={buildExampleRemixHref(example.example_id)} className="btn-secondary mt-auto w-full">
                Remix
              </Link>
            </article>
          )
        })}
      </div>

      {visibleExamples.length === 0 ? (
        <div className="card-primary">
          <p className="text-gray-text">No examples in this category yet.</p>
        </div>
      ) : null}
    </section>
  )
}
