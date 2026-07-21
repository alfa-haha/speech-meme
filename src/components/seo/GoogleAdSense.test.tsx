import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import GoogleAdSense from './GoogleAdSense'

describe('GoogleAdSense', () => {
  afterEach(cleanup)

  it('renders nothing without a client ID', () => {
    const { container } = render(<GoogleAdSense client="" />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders the standard asynchronous AdSense tag', () => {
    render(<GoogleAdSense client="ca-pub-1795894285291235" />)
    const script = document.head.querySelector('#google-adsense')

    expect(script).toHaveAttribute(
      'src',
      'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1795894285291235',
    )
    expect(script).toHaveAttribute('async')
    expect(script).toHaveAttribute('crossorigin', 'anonymous')
  })
})
