import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Footer from './Footer'

describe('Footer', () => {
  it('renders a quiet external support link to Ko-fi', () => {
    render(<Footer />)

    const supportLink = screen.getByRole('link', { name: /Support SpeechMeme/i })
    expect(supportLink).toHaveAttribute('href', 'https://ko-fi.com/alfahaha')
    expect(supportLink).toHaveAttribute('target', '_blank')

    const rel = supportLink.getAttribute('rel') ?? ''
    expect(rel).toContain('noopener')
    expect(rel).toContain('noreferrer')

    const changelogLink = screen.getByRole('link', { name: 'Changelog' })
    expect(changelogLink.getAttribute('href')?.replace(/\/+$/, '')).toBe('/changelog')
  })
})
