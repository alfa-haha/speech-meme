import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import DonationPrompt from '@/components/editor/DonationPrompt'

describe('DonationPrompt', () => {
  const onNotNow = vi.fn()
  const onDismiss = vi.fn()
  const onSupport = vi.fn()

  const baseProps = {
    isOpen: true,
    isMobile: false,
    onNotNow,
    onDismiss,
    onSupport,
  }

  beforeEach(() => {
    onNotNow.mockClear()
    onDismiss.mockClear()
    onSupport.mockClear()
  })

  it('renders the approved copy', () => {
    render(<DonationPrompt {...baseProps} />)

    expect(screen.getByText('Made something you like?')).toBeInTheDocument()
    expect(screen.getByText(/SpeechMeme is free to use\./)).toBeInTheDocument()
    expect(screen.getByText('No paywall. No ads. Just optional support.')).toBeInTheDocument()
  })

  it('renders outside the local container so parent transforms cannot reposition it', () => {
    render(
      <div data-testid="toolbar-shell">
        <DonationPrompt {...baseProps} />
      </div>,
    )

    expect(screen.getByTestId('toolbar-shell')).not.toContainElement(screen.getByRole('dialog'))
    expect(document.body).toContainElement(screen.getByRole('dialog'))
  })

  it('calls support handler from the CTA', () => {
    render(<DonationPrompt {...baseProps} />)
    fireEvent.click(screen.getByRole('button', { name: 'Support with a tiny cake 🍰' }))
    expect(onSupport).toHaveBeenCalledTimes(1)
  })

  it('closes as not now when clicking the backdrop', () => {
    render(<DonationPrompt {...baseProps} />)
    fireEvent.click(screen.getByTestId('donation-prompt-backdrop'))
    expect(onNotNow).toHaveBeenCalledTimes(1)
  })

  it('calls dismiss handler from the dismissal action', () => {
    render(<DonationPrompt {...baseProps} />)
    fireEvent.click(screen.getByRole('button', { name: "Don't show again" }))
    expect(onDismiss).toHaveBeenCalledTimes(1)
  })
})
