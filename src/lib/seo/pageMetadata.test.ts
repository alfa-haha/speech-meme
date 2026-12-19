import { describe, expect, it } from 'vitest'
import { createPageMetadata } from './pageMetadata'

describe('createPageMetadata', () => {
  it('uses exact absolute title without appending duplicate brand suffix', () => {
    const meta = createPageMetadata({
      title: 'Discord Speech Bubble Maker — Free PNG & GIF Export',
      description: 'Test description',
      path: '/discord-speech-bubble-maker/',
    })

    expect(meta.title).toEqual({
      absolute: 'Discord Speech Bubble Maker — Free PNG & GIF Export',
    })
    expect(meta.openGraph?.title).toBe(
      'Discord Speech Bubble Maker — Free PNG & GIF Export',
    )
    expect(meta.twitter?.title).toBe(
      'Discord Speech Bubble Maker — Free PNG & GIF Export',
    )
    expect(meta.openGraph?.locale).toBe('en_US')
    expect(meta.alternates?.canonical).toBe('/discord-speech-bubble-maker/')
    expect(meta.openGraph?.images).toEqual([
      {
        url: 'https://speechmeme.org/brand/og-default.png',
        width: 1200,
        height: 630,
        alt: 'Discord Speech Bubble Maker — Free PNG & GIF Export',
      },
    ])
    expect(meta.twitter?.images).toEqual(['https://speechmeme.org/brand/og-default.png'])
  })

  it('supports Spanish locale, custom ogImage, and hreflang alternates', () => {
    const meta = createPageMetadata({
      title: 'Generador de Globo de Texto Meme',
      description: 'Descripción en español',
      path: '/es/',
      lang: 'es',
      ogImage: '/brand/logo.png',
      alternatesLanguages: {
        en: 'https://speechmeme.org/',
        es: 'https://speechmeme.org/es/',
        'x-default': 'https://speechmeme.org/',
      },
    })

    expect(meta.openGraph?.locale).toBe('es_MX')
    expect(meta.openGraph?.url).toBe('https://speechmeme.org/es/')
    expect(meta.openGraph?.images).toEqual([
      {
        url: 'https://speechmeme.org/brand/logo.png',
        alt: 'Generador de Globo de Texto Meme',
      },
    ])
    expect(meta.alternates?.languages).toEqual({
      en: 'https://speechmeme.org/',
      es: 'https://speechmeme.org/es/',
      'x-default': 'https://speechmeme.org/',
    })
  })
})
