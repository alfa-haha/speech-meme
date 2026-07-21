import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import PrivacyChoices from './PrivacyChoices'

describe('PrivacyChoices', () => {
  afterEach(() => {
    cleanup()
    delete window.googlefc
  })

  it('opens the Google revocation message when the API is available', () => {
    const showRevocationMessage = vi.fn()
    window.googlefc = { callbackQueue: [], showRevocationMessage }

    render(<PrivacyChoices />)
    fireEvent.click(screen.getByRole('button', { name: 'Privacy Choices' }))

    expect(showRevocationMessage).toHaveBeenCalledOnce()
  })

  it('queues readiness and enables the control when Google becomes ready', () => {
    window.googlefc = { callbackQueue: [] }
    render(<PrivacyChoices />)
    expect(screen.getByRole('link', { name: 'Privacy Choices' })).toHaveAttribute('href', '/privacy')

    const queued = window.googlefc.callbackQueue[0]
    window.googlefc.showRevocationMessage = vi.fn()
    act(() => queued.CONSENT_API_READY())

    expect(screen.getByRole('button', { name: 'Privacy Choices' })).toBeInTheDocument()
  })

  it('links to the privacy policy when the Google API is unavailable', () => {
    render(<PrivacyChoices />)
    expect(screen.getByRole('link', { name: 'Privacy Choices' })).toHaveAttribute('href', '/privacy')
  })
})
