import { describe, expect, it } from 'vitest'
import { LIBRARY_PAGES } from './libraryPages'
import { TOOL_PAGES } from './toolPages'

const allPages = [
  ...Object.values(TOOL_PAGES),
  ...Object.values(LIBRARY_PAGES),
]

describe('19-page SEO metadata and content guardrails', () => {
  it('covers exactly 19 unique canonical URLs with trailing slashes', () => {
    expect(allPages).toHaveLength(19)

    const paths = allPages.map((p) => p.canonicalPath)
    expect(new Set(paths).size).toBe(19)

    for (const path of paths) {
      expect(path.startsWith('/')).toBe(true)
      expect(path.endsWith('/')).toBe(true)
    }
  })

  it('enforces unique SEO titles (48-55 chars) and unique meta descriptions (145-160 chars)', () => {
    const titles = allPages.map((p) => p.seoTitle)
    const descriptions = allPages.map((p) => p.metaDescription)

    expect(new Set(titles).size).toBe(19)
    expect(new Set(descriptions).size).toBe(19)

    for (const page of allPages) {
      expect(page.seoTitle.length, `${page.canonicalPath} title`).toBeGreaterThanOrEqual(48)
      expect(page.seoTitle.length, `${page.canonicalPath} title`).toBeLessThanOrEqual(55)
      expect(page.seoTitle).not.toContain('| SpeechMeme')

      expect(page.metaDescription.length, `${page.canonicalPath} meta`).toBeGreaterThanOrEqual(145)
      expect(page.metaDescription.length, `${page.canonicalPath} meta`).toBeLessThanOrEqual(160)
    }
  })

  it('contains no Chinese characters, no raw markdown links, and uses trailing slashes on internal links', () => {
    for (const page of allPages) {
      const serialized = JSON.stringify(page)
      expect(/[\u4e00-\u9fff]/.test(serialized), page.canonicalPath).toBe(false)
      expect(/\]\(\//.test(serialized), `${page.canonicalPath} raw markdown link`).toBe(false)
      expect(/\*\*/.test(serialized), `${page.canonicalPath} raw bold markdown`).toBe(false)
      expect(page.faqs.length, `${page.canonicalPath} faqs`).toBeGreaterThanOrEqual(5)

      for (const link of page.crossLinks) {
        expect(link.href.startsWith('/'), `${page.canonicalPath} -> ${link.href}`).toBe(true)
        expect(link.href.endsWith('/'), `${page.canonicalPath} -> ${link.href}`).toBe(true)
      }
    }
  })
})
