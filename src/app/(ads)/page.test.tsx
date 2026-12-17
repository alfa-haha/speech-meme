import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import HomePage from './page'

describe('HomePage compliance and technical SEO', () => {
  afterEach(cleanup)

  it('does not overstate local processing or commercial-use rights', () => {
    const { container } = render(<HomePage />)
    const text = container.textContent ?? ''

    expect(text).not.toContain('Nothing ever leaves your device')
    expect(text).not.toContain('All memes you create are yours to use however you want')
    expect(text).toContain(
      'Your uploaded images and speech-bubble text are processed locally in your browser and are not uploaded to or stored on SpeechMeme servers.',
    )
    expect(text).toContain(
      'Commercial use depends on the rights you hold. You are responsible for ensuring you have the necessary rights',
    )
  })

  it('renders English FAQPage JSON-LD without Chinese characters and links all 5 landing pages', () => {
    const { container } = render(<HomePage />)

    const faqScript = container.querySelector('#ld-faq')
    expect(faqScript).not.toBeNull()
    const faqHtml = faqScript?.textContent ?? ''
    expect(faqHtml).toContain('"@type":"FAQPage"')
    expect(faqHtml).toContain('"inLanguage":"en"')
    expect(/[\u4e00-\u9fff]/.test(container.innerHTML)).toBe(false)

    const expectedRoutes = [
      '/discord-speech-bubble-maker',
      '/add-speech-bubble-to-image',
      '/transparent-speech-bubble-png',
      '/no-watermark-speech-bubble',
      '/speech-bubble-generator',
      '/speech-bubble-png',
      '/templates',
    ]
    const normalizedHrefs = Array.from(container.querySelectorAll('a')).map((a) =>
      (a.getAttribute('href') ?? '').replace(/\/+$/, ''),
    )
    for (const route of expectedRoutes) {
      expect(normalizedHrefs).toContain(route)
    }
  })
})
