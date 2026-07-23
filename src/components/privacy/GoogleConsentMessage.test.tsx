import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import GoogleConsentMessage from './GoogleConsentMessage'

describe('GoogleConsentMessage', () => {
  afterEach(() => {
    cleanup()
    document.head.querySelector('#google-consent-message')?.remove()
    window.history.replaceState({}, '', '/')
  })

  it('renders nothing without a publisher ID', () => {
    const { container } = render(<GoogleConsentMessage publisherId="" />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders the Google Funding Choices loader for the publisher', () => {
    render(<GoogleConsentMessage publisherId="ca-pub-1795894285291235" />)
    const bootstrap = document.querySelector('#google-consent-bootstrap')

    expect(bootstrap?.textContent).toContain(
      'https://fundingchoicesmessages.google.com/i/ca-pub-1795894285291235',
    )
  })

  it('forwards supported Google message preview parameters', () => {
    window.history.replaceState({}, '', '/?fc=alwaysshow&fctype=gdpr')
    render(<GoogleConsentMessage publisherId="ca-pub-1795894285291235" />)

    const bootstrap = document.querySelector('#google-consent-bootstrap')
    Function(bootstrap?.textContent ?? '')()

    expect(document.head.querySelector('#google-consent-message')).toHaveAttribute(
      'src',
      'https://fundingchoicesmessages.google.com/i/ca-pub-1795894285291235?fc=alwaysshow&fctype=gdpr&ers=2',
    )
  })
})
