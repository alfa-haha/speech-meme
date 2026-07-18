import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import GoogleAdSense from './GoogleAdSense'

vi.mock('next/script', () => ({
  default: ({ src, id }: { src?: string; id?: string }) => (
    <span data-testid="next-script" data-script-id={id} data-src={src} />
  ),
}))

describe('GoogleAdSense', () => {
  afterEach(cleanup)

  it('renders nothing without a client ID', () => {
    const { container } = render(<GoogleAdSense client="" />)
    expect(container).toBeEmptyDOMElement()
  })

  it('renders the AdSense loader with the configured client', () => {
    const { getByTestId } = render(
      <GoogleAdSense client="ca-pub-1795894285291235" />,
    )
    const script = getByTestId('next-script')

    expect(script).toHaveAttribute(
      'data-src',
      'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1795894285291235',
    )
    expect(script).toHaveAttribute('data-script-id', 'google-adsense')
  })
})
