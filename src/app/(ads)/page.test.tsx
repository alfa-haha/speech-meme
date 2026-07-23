import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import HomePage from './page'

describe('HomePage compliance copy', () => {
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
})
