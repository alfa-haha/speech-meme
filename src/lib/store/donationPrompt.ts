export const DONATION_PROMPT_KEY = 'sm_donation_prompt_state'
export const EXPORT_SUCCESS_COUNT_KEY = 'sm_export_success_count'
export const SESSION_CLOSED_KEY = 'sm_donation_prompt_session_closed'

export type DonationPromptAction = 'not_now' | 'dismiss_60d' | 'donated'

export interface DonationPromptState {
  hasShown: boolean
  lastShownAt: string
  nextEligibleAt: string
  lastAction: DonationPromptAction
}

const COOLDOWN_DAYS: Record<DonationPromptAction, number> = {
  not_now: 14,
  dismiss_60d: 60,
  donated: 120,
}

function canUseBrowserStorage(): boolean {
  return typeof window !== 'undefined'
}

function addDays(date: Date, days: number): string {
  return new Date(date.getTime() + days * 24 * 60 * 60 * 1000).toISOString()
}

export function getDonationPromptState(): DonationPromptState | null {
  if (!canUseBrowserStorage()) return null

  try {
    const raw = window.localStorage.getItem(DONATION_PROMPT_KEY)
    if (!raw) return null

    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return null

    if (
      typeof parsed.hasShown !== 'boolean' ||
      typeof parsed.lastShownAt !== 'string' ||
      typeof parsed.nextEligibleAt !== 'string' ||
      !['not_now', 'dismiss_60d', 'donated'].includes(parsed.lastAction)
    ) {
      return null
    }

    return parsed as DonationPromptState
  } catch (error) {
    console.warn('Failed to read donation prompt state:', error)
    return null
  }
}

export function incrementExportSuccessCount(): number {
  if (!canUseBrowserStorage()) return 0

  try {
    const current = Number(window.localStorage.getItem(EXPORT_SUCCESS_COUNT_KEY) ?? '0') || 0
    const next = current + 1
    window.localStorage.setItem(EXPORT_SUCCESS_COUNT_KEY, String(next))
    return next
  } catch (error) {
    console.warn('Failed to increment export success count:', error)
    return 0
  }
}

export function markDonationPromptSessionClosed(): void {
  if (!canUseBrowserStorage()) return

  try {
    window.sessionStorage.setItem(SESSION_CLOSED_KEY, 'true')
  } catch (error) {
    console.warn('Failed to mark donation prompt session closed:', error)
  }
}

export function isDonationPromptSessionClosed(): boolean {
  if (!canUseBrowserStorage()) return false

  try {
    return window.sessionStorage.getItem(SESSION_CLOSED_KEY) === 'true'
  } catch (error) {
    console.warn('Failed to read donation prompt session state:', error)
    return false
  }
}

export function isDonationPromptEligible(now = new Date()): boolean {
  if (isDonationPromptSessionClosed()) return false

  const state = getDonationPromptState()
  if (!state) return true

  return new Date(state.nextEligibleAt).getTime() <= now.getTime()
}

export function markDonationPromptAction(
  action: DonationPromptAction,
  now = new Date(),
): DonationPromptState {
  const nextState: DonationPromptState = {
    hasShown: true,
    lastShownAt: now.toISOString(),
    nextEligibleAt: addDays(now, COOLDOWN_DAYS[action]),
    lastAction: action,
  }

  if (!canUseBrowserStorage()) return nextState

  try {
    window.localStorage.setItem(DONATION_PROMPT_KEY, JSON.stringify(nextState))
  } catch (error) {
    console.warn('Failed to persist donation prompt state:', error)
  }

  return nextState
}
