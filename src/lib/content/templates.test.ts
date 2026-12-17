import { existsSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { getTemplateBySlug, TEMPLATE_ENTRIES } from './templates'

describe('templates catalog', () => {
  it('exposes 10 unique templates with valid titles and local preview assets', () => {
    expect(TEMPLATE_ENTRIES).toHaveLength(10)
    const slugs = new Set(TEMPLATE_ENTRIES.map((t) => t.slug))
    expect(slugs.size).toBe(10)

    for (const tpl of TEMPLATE_ENTRIES) {
      expect(tpl.seoTitle.length).toBeLessThanOrEqual(60)
      expect(tpl.faqs.length).toBeGreaterThanOrEqual(3)
      expect(existsSync(path.join('public', tpl.previewImg))).toBe(true)
      if (tpl.preset.defaultBgImage) {
        expect(existsSync(path.join('public', tpl.preset.defaultBgImage))).toBe(true)
      }
      expect(getTemplateBySlug(tpl.slug)?.title).toBe(tpl.title)
    }
  })
})
