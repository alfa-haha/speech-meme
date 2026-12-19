import { describe, expect, it } from 'vitest'
import { buildCanonicalShareUrl, buildSocialShareUrls } from './shareUrl'

describe('shareUrl helpers', () => {
  it('normalizes canonical share URLs cleanly', () => {
    expect(buildCanonicalShareUrl(null)).toBe('https://speechmeme.org/')
    expect(buildCanonicalShareUrl(undefined)).toBe('https://speechmeme.org/')
    expect(buildCanonicalShareUrl('/')).toBe('https://speechmeme.org/')
    expect(buildCanonicalShareUrl('/thought-bubble-generator')).toBe(
      'https://speechmeme.org/thought-bubble-generator/',
    )
    expect(buildCanonicalShareUrl('/thought-bubble-generator/?example_id=cat-1#top')).toBe(
      'https://speechmeme.org/thought-bubble-generator/',
    )
    expect(buildCanonicalShareUrl('manga-speech-bubble-generator?foo=bar')).toBe(
      'https://speechmeme.org/manga-speech-bubble-generator/',
    )
  })

  it('builds X, Reddit, WhatsApp, and Telegram share intent URLs', () => {
    const url = 'https://speechmeme.org/thought-bubble-generator/'
    const title = 'Thought Bubble Generator — SpeechMeme'
    const links = buildSocialShareUrls(url, title)

    expect(links.x).toBe(
      `https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    )
    expect(links.reddit).toBe(
      `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
    )
    expect(links.whatsapp).toBe(
      `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
    )
    expect(links.telegram).toBe(
      `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    )
  })
})
