import { afterEach, describe, expect, it } from 'vitest'
import { getAdSenseClient, isAdSenseEnabled } from './ads'

const originalEnabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLED
const originalClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT

describe('ads config', () => {
  afterEach(() => {
    if (originalEnabled === undefined) {
      delete process.env.NEXT_PUBLIC_ADSENSE_ENABLED
    } else {
      process.env.NEXT_PUBLIC_ADSENSE_ENABLED = originalEnabled
    }

    if (originalClient === undefined) {
      delete process.env.NEXT_PUBLIC_ADSENSE_CLIENT
    } else {
      process.env.NEXT_PUBLIC_ADSENSE_CLIENT = originalClient
    }
  })

  it('returns false when NEXT_PUBLIC_ADSENSE_ENABLED is unset', () => {
    delete process.env.NEXT_PUBLIC_ADSENSE_ENABLED
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT = 'ca-pub-1795894285291235'

    expect(isAdSenseEnabled()).toBe(false)
  })

  it('returns false when NEXT_PUBLIC_ADSENSE_ENABLED is false', () => {
    process.env.NEXT_PUBLIC_ADSENSE_ENABLED = 'false'
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT = 'ca-pub-1795894285291235'

    expect(isAdSenseEnabled()).toBe(false)
  })

  it('returns false when enabled is true but client ID is missing', () => {
    process.env.NEXT_PUBLIC_ADSENSE_ENABLED = 'true'
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT = '   '

    expect(getAdSenseClient()).toBe('')
    expect(isAdSenseEnabled()).toBe(false)
  })

  it('returns true when enabled is true and client ID is present', () => {
    process.env.NEXT_PUBLIC_ADSENSE_ENABLED = 'true'
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT = 'ca-pub-1795894285291235'

    expect(getAdSenseClient()).toBe('ca-pub-1795894285291235')
    expect(isAdSenseEnabled()).toBe(true)
  })
})
