import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import TermsPage from './page'

describe('TermsPage', () => {
  afterEach(cleanup)

  it('contains user, asset, and copyright complaint terms', () => {
    const { container } = render(<TermsPage />)
    expect(screen.getByRole('heading', { name: 'Your content' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'SpeechMeme templates and assets' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Copyright complaints' })).toBeInTheDocument()
    expect(container.textContent).toContain('relevant URL')
    expect(container.textContent).toContain('description of the work')
    expect(container.textContent).toContain('contact details')
  })
})
