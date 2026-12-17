import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import sitemap from './sitemap'

afterEach(() => {
  vi.useRealTimers()
})

describe('technical SEO signals', () => {
  it('publishes deterministic apex-host sitemap URLs without retired routes', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-08-01T00:00:00Z'))
    const entries = sitemap()
    vi.setSystemTime(new Date('2027-08-01T00:00:00Z'))
    const laterEntries = sitemap()
    const urls = entries.map((entry) => entry.url)

    expect(laterEntries).toEqual(entries)
    expect(new Set(urls).size).toBe(urls.length)
    expect(urls).toContain('https://speechmeme.org/speech-bubble-png/')
    expect(urls).toContain('https://speechmeme.org/templates/')

    for (const entry of entries) {
      expect(entry.url).toMatch(/^https:\/\/speechmeme\.org\/.+\/$|^https:\/\/speechmeme\.org\/$/)
      expect(entry.url).not.toContain('://www.')
      expect(entry.url).not.toContain('/editor/')
      expect(entry.url).not.toContain('/examples/')
      expect(entry.lastModified).toBeUndefined()
    }
  })

  it('redirects known legacy asset and consolidated routes to current targets', () => {
    const redirects = readFileSync('public/_redirects', 'utf8')
    const expectedRules = [
      '/editor / 301',
      '/editor/ / 301',
      '/examples /templates/ 301',
      '/examples/ /templates/ 301',
      '/favicon.ico /brand/favicon.ico 301',
      '/bubbles/rounded-left.svg /bubbles/tail_left.png 301',
      '/bubbles/rounded-right.svg /bubbles/tail_right.png 301',
      '/bubbles/rounded-big-left.svg /bubbles/big_tail_left.png 301',
      '/bubbles/rounded-big-center.svg /bubbles/big_tail_center.png 301',
      '/bubbles/rectangle-center.svg /bubbles/rectangle_tail_center.png 301',
    ]

    for (const rule of expectedRules) {
      expect(redirects).toContain(rule)
    }
  })
})
