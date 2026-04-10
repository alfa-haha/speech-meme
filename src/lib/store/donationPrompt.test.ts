import {
  DONATION_PROMPT_KEY,
  EXPORT_SUCCESS_COUNT_KEY,
  getDonationPromptState,
  incrementExportSuccessCount,
  isDonationPromptEligible,
  markDonationPromptAction,
  markDonationPromptSessionClosed,
} from '@/lib/store/donationPrompt'

describe('donationPrompt storage', () => {
  it('increments successful file exports in localStorage', () => {
    expect(incrementExportSuccessCount()).toBe(1)
    expect(incrementExportSuccessCount()).toBe(2)
    expect(window.localStorage.getItem(EXPORT_SUCCESS_COUNT_KEY)).toBe('2')
  })

  it('treats a fresh browser as eligible', () => {
    expect(isDonationPromptEligible(new Date('2026-04-10T12:00:00.000Z'))).toBe(true)
  })

  it('blocks eligibility while cooldown is active', () => {
    window.localStorage.setItem(
      DONATION_PROMPT_KEY,
      JSON.stringify({
        hasShown: true,
        lastShownAt: '2026-04-10T12:00:00.000Z',
        nextEligibleAt: '2026-04-20T12:00:00.000Z',
        lastAction: 'not_now',
      }),
    )

    expect(isDonationPromptEligible(new Date('2026-04-15T12:00:00.000Z'))).toBe(false)
  })

  it('blocks eligibility after session dismissal', () => {
    markDonationPromptSessionClosed()
    expect(isDonationPromptEligible(new Date('2026-04-15T12:00:00.000Z'))).toBe(false)
  })

  it('writes a 14 day cooldown for not_now', () => {
    markDonationPromptAction('not_now', new Date('2026-04-10T12:00:00.000Z'))

    expect(getDonationPromptState()).toEqual({
      hasShown: true,
      lastShownAt: '2026-04-10T12:00:00.000Z',
      nextEligibleAt: '2026-04-24T12:00:00.000Z',
      lastAction: 'not_now',
    })
  })

  it('writes a 60 day cooldown for dismiss_60d', () => {
    markDonationPromptAction('dismiss_60d', new Date('2026-04-10T12:00:00.000Z'))

    expect(getDonationPromptState()?.nextEligibleAt).toBe('2026-06-09T12:00:00.000Z')
    expect(getDonationPromptState()?.lastAction).toBe('dismiss_60d')
  })

  it('writes a 120 day cooldown for donated', () => {
    markDonationPromptAction('donated', new Date('2026-04-10T12:00:00.000Z'))

    expect(getDonationPromptState()?.nextEligibleAt).toBe('2026-08-08T12:00:00.000Z')
    expect(getDonationPromptState()?.lastAction).toBe('donated')
  })
})
