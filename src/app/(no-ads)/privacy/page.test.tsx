import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import PrivacyPage from './page'

describe('PrivacyPage', () => {
  afterEach(cleanup)

  it('contains the six required privacy modules', () => {
    render(<PrivacyPage />)
    for (const name of ['What we process locally', 'Local storage', 'Analytics', 'Advertising', 'Your choices', 'Contact and updates']) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument()
    }
  })

  it('discloses local processing and third-party data use', () => {
    const { container } = render(<PrivacyPage />)
    const text = container.textContent ?? ''
    expect(text).toContain('Your uploaded images and the text you add to speech bubbles are processed locally in your browser and are not uploaded to or stored on SpeechMeme servers.')
    expect(text).toContain('We may use Google Analytics, Microsoft Clarity, and—when ads are enabled—Google AdSense.')
    expect(text).toContain('Google and its partners may use cookies to serve and measure ads')
  })
})
