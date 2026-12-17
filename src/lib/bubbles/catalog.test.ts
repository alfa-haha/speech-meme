import { existsSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  BUBBLE_PNG_CATALOG,
  FEATURED_BUBBLE_PAGES,
  getBubbleAssetsByCategory,
  getFeaturedBubblePage,
} from './catalog'

describe('transparent PNG bubble catalog', () => {
  it('contains at least 80 generated bubble PNG items across all 4 categories', () => {
    expect(BUBBLE_PNG_CATALOG.length).toBeGreaterThanOrEqual(80)
    expect(getBubbleAssetsByCategory('speech').length).toBeGreaterThanOrEqual(20)
    expect(getBubbleAssetsByCategory('thought').length).toBeGreaterThanOrEqual(16)
    expect(getBubbleAssetsByCategory('text').length).toBeGreaterThanOrEqual(16)
    expect(getBubbleAssetsByCategory('manga').length).toBeGreaterThanOrEqual(16)
  })

  it('has 12 unique featured bubble pages with existing 512px and 1024px PNG files', () => {
    expect(FEATURED_BUBBLE_PAGES).toHaveLength(12)
    const slugs = new Set(FEATURED_BUBBLE_PAGES.map((p) => p.slug))
    expect(slugs.size).toBe(12)

    for (const meta of FEATURED_BUBBLE_PAGES) {
      expect(meta.title.length).toBeLessThanOrEqual(60)
      const resolved = getFeaturedBubblePage(meta.slug)
      expect(resolved).not.toBeNull()
      if (!resolved) continue
      expect(existsSync(path.join('public', resolved.asset.png512))).toBe(true)
      expect(resolved.asset.png1024).toBeDefined()
      if (resolved.asset.png1024) {
        expect(existsSync(path.join('public', resolved.asset.png1024))).toBe(true)
      }
    }
  })
})
