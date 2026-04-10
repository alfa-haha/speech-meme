import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useDonationPrompt } from '@/lib/hooks/useDonationPrompt'
import {
  getDonationPromptState,
  SESSION_CLOSED_KEY,
} from '@/lib/store/donationPrompt'

describe('useDonationPrompt', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('opens after a 1 second delay for an eligible export', () => {
    const { result } = renderHook(() => useDonationPrompt())

    act(() => {
      result.current.notifySuccessfulExport()
    })

    expect(result.current.isOpen).toBe(false)

    act(() => {
      vi.advanceTimersByTime(1000)
    })

    expect(result.current.isOpen).toBe(true)
  })

  it('ignores duplicate export notifications while scheduled', () => {
    const { result } = renderHook(() => useDonationPrompt())

    act(() => {
      result.current.notifySuccessfulExport()
      result.current.notifySuccessfulExport()
      vi.advanceTimersByTime(1000)
    })

    expect(result.current.isOpen).toBe(true)
    expect(window.localStorage.getItem('sm_export_success_count')).toBe('2')
  })

  it('writes not_now state and closes the prompt', () => {
    const { result } = renderHook(() => useDonationPrompt())

    act(() => {
      result.current.notifySuccessfulExport()
      vi.advanceTimersByTime(1000)
      result.current.dismissNotNow()
    })

    expect(result.current.isOpen).toBe(false)
    expect(getDonationPromptState()?.lastAction).toBe('not_now')
    expect(window.sessionStorage.getItem(SESSION_CLOSED_KEY)).toBe('true')
  })

  it('writes dismiss_60d state and closes the prompt', () => {
    const { result } = renderHook(() => useDonationPrompt())

    act(() => {
      result.current.notifySuccessfulExport()
      vi.advanceTimersByTime(1000)
      result.current.dismissFor60Days()
    })

    expect(result.current.isOpen).toBe(false)
    expect(getDonationPromptState()?.lastAction).toBe('dismiss_60d')
  })

  it('writes donated state and closes the prompt', () => {
    const { result } = renderHook(() => useDonationPrompt())

    act(() => {
      result.current.notifySuccessfulExport()
      vi.advanceTimersByTime(1000)
      result.current.markDonated()
    })

    expect(result.current.isOpen).toBe(false)
    expect(getDonationPromptState()?.lastAction).toBe('donated')
  })
})
