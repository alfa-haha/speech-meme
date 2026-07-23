import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import GoogleConsentMessage from './GoogleConsentMessage'

describe('GoogleConsentMessage', () => {
  afterEach(cleanup)

  it('renders nothing without a publisher ID', () => {
    const { container } = render(<GoogleConsentMessage publisherId="" />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders the Google Funding Choices loader for the publisher', () => {
    render(<GoogleConsentMessage publisherId="ca-pub-1795894285291235" />)
    const script = document.head.querySelector('#google-consent-message')

    expect(script).toHaveAttribute(
      'src',
      'https://fundingchoicesmessages.google.com/i/ca-pub-1795894285291235',
    )
    expect(script).toHaveAttribute('async')
  })
})
