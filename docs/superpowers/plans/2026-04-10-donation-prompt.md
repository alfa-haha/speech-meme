# Donation Prompt Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a lightweight Ko-fi donation prompt that appears after successful PNG/GIF file exports, respects cooldown/session suppression rules, and does not affect the existing export flow.

**Architecture:** Keep export generation logic unchanged and layer the feature on top of export success in the editor UI. Put cooldown and persistence rules into a dedicated storage utility, use a small client hook to coordinate eligibility and delayed opening, and render a standalone prompt component that switches between desktop modal and mobile bottom sheet.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS, Vitest, jsdom, Testing Library

---

## File Map

- Create: `docs/superpowers/plans/2026-04-10-donation-prompt.md`
  - Implementation plan for this feature.
- Modify: `package.json`
  - Add minimal test scripts and test dependencies.
- Create: `vitest.config.ts`
  - Configure Vitest with `jsdom` and path aliases.
- Create: `src/test/setup.ts`
  - Register Testing Library matchers and clear browser storage between tests.
- Create: `src/lib/store/donationPrompt.ts`
  - Read/write donation prompt state, export count, cooldown dates, and session suppression.
- Create: `src/lib/store/donationPrompt.test.ts`
  - Unit tests for cooldown and persistence behavior.
- Create: `src/lib/hooks/useDonationPrompt.ts`
  - Coordinate delayed opening, duplicate suppression, and button actions.
- Create: `src/lib/hooks/useDonationPrompt.test.tsx`
  - Hook tests using fake timers and browser storage.
- Create: `src/components/editor/DonationPrompt.tsx`
  - Prompt UI for desktop modal and mobile sheet variants.
- Create: `src/components/editor/DonationPrompt.test.tsx`
  - UI tests for render, CTA wiring, and close behaviors.
- Modify: `src/components/editor/EditorExportActions.tsx`
  - Trigger the prompt after successful PNG/GIF export only.

## Task 1: Add the Minimal Test Harness

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`
- Create: `src/test/setup.ts`

- [ ] **Step 1: Write the failing config-level test command**

Run:

```bash
npm test
```

Expected:

```text
npm error Missing script: "test"
```

- [ ] **Step 2: Add test dependencies and scripts**

Update `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3",
    "@tailwindcss/postcss": "^4",
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.1.0",
    "@testing-library/user-event": "^14.5.2",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "autoprefixer": "^10.4.21",
    "eslint": "^9",
    "eslint-config-next": "15.5.6",
    "jsdom": "^25.0.1",
    "tailwindcss": "^4.1.14",
    "typescript": "^5",
    "vitest": "^2.1.8"
  }
}
```

Create `vitest.config.ts`:

```ts
import { defineConfig } from 'vitest/config'
import path from 'node:path'

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    clearMocks: true,
    restoreMocks: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
```

Create `src/test/setup.ts`:

```ts
import '@testing-library/jest-dom/vitest'
import { afterEach, beforeEach } from 'vitest'
import { cleanup } from '@testing-library/react'

beforeEach(() => {
  window.localStorage.clear()
  window.sessionStorage.clear()
})

afterEach(() => {
  cleanup()
})
```

- [ ] **Step 3: Install the new test dependencies**

Run:

```bash
npm install
```

Expected:

```text
added/changed packages including vitest, jsdom, and @testing-library/*
```

- [ ] **Step 4: Run the test command and confirm the harness is live**

Run:

```bash
npm test
```

Expected:

```text
No test files found, exiting with code 1
```

- [ ] **Step 5: Commit the harness setup**

Run:

```bash
git add package.json package-lock.json vitest.config.ts src/test/setup.ts
git commit -m "test: add vitest harness for donation prompt"
```

## Task 2: Build and Test Donation Prompt Storage

**Files:**
- Create: `src/lib/store/donationPrompt.ts`
- Create: `src/lib/store/donationPrompt.test.ts`

- [ ] **Step 1: Write the failing storage tests**

Create `src/lib/store/donationPrompt.test.ts`:

```ts
import {
  DONATION_PROMPT_KEY,
  EXPORT_SUCCESS_COUNT_KEY,
  SESSION_CLOSED_KEY,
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
```

- [ ] **Step 2: Run the storage test and verify red**

Run:

```bash
npm test -- src/lib/store/donationPrompt.test.ts
```

Expected:

```text
FAIL
Error: Failed to resolve import "@/lib/store/donationPrompt"
```

- [ ] **Step 3: Write the minimal storage implementation**

Create `src/lib/store/donationPrompt.ts`:

```ts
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

function addDays(date: Date, days: number): string {
  return new Date(date.getTime() + days * 24 * 60 * 60 * 1000).toISOString()
}

export function getDonationPromptState(): DonationPromptState | null {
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
  try {
    window.sessionStorage.setItem(SESSION_CLOSED_KEY, 'true')
  } catch (error) {
    console.warn('Failed to mark donation prompt session closed:', error)
  }
}

export function isDonationPromptSessionClosed(): boolean {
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

export function markDonationPromptAction(action: DonationPromptAction, now = new Date()): DonationPromptState {
  const nextState: DonationPromptState = {
    hasShown: true,
    lastShownAt: now.toISOString(),
    nextEligibleAt: addDays(now, COOLDOWN_DAYS[action]),
    lastAction: action,
  }

  try {
    window.localStorage.setItem(DONATION_PROMPT_KEY, JSON.stringify(nextState))
  } catch (error) {
    console.warn('Failed to persist donation prompt state:', error)
  }

  return nextState
}
```

- [ ] **Step 4: Run the storage test and verify green**

Run:

```bash
npm test -- src/lib/store/donationPrompt.test.ts
```

Expected:

```text
✓ 7 tests passed
```

- [ ] **Step 5: Commit the storage layer**

Run:

```bash
git add src/lib/store/donationPrompt.ts src/lib/store/donationPrompt.test.ts
git commit -m "feat: add donation prompt storage rules"
```

## Task 3: Build and Test the Donation Prompt Hook

**Files:**
- Create: `src/lib/hooks/useDonationPrompt.ts`
- Create: `src/lib/hooks/useDonationPrompt.test.tsx`

- [ ] **Step 1: Write the failing hook tests**

Create `src/lib/hooks/useDonationPrompt.test.tsx`:

```tsx
import { act, renderHook } from '@testing-library/react'
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest'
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
```

- [ ] **Step 2: Run the hook tests and verify red**

Run:

```bash
npm test -- src/lib/hooks/useDonationPrompt.test.tsx
```

Expected:

```text
FAIL
Error: Failed to resolve import "@/lib/hooks/useDonationPrompt"
```

- [ ] **Step 3: Write the minimal hook implementation**

Create `src/lib/hooks/useDonationPrompt.ts`:

```ts
'use client'

import { useEffect, useRef, useState } from 'react'
import {
  incrementExportSuccessCount,
  isDonationPromptEligible,
  markDonationPromptAction,
  markDonationPromptSessionClosed,
} from '@/lib/store/donationPrompt'

const OPEN_DELAY_MS = 1000

export function useDonationPrompt() {
  const [isOpen, setIsOpen] = useState(false)
  const timerRef = useRef<number | null>(null)
  const scheduledRef = useRef(false)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
    scheduledRef.current = false
  }

  const closeWithAction = (action: 'not_now' | 'dismiss_60d' | 'donated') => {
    clearTimer()
    markDonationPromptAction(action)
    markDonationPromptSessionClosed()
    setIsOpen(false)
  }

  const notifySuccessfulExport = () => {
    incrementExportSuccessCount()
    if (isOpen || scheduledRef.current || !isDonationPromptEligible()) return

    scheduledRef.current = true
    timerRef.current = window.setTimeout(() => {
      scheduledRef.current = false
      if (!isDonationPromptEligible()) return
      setIsOpen(true)
    }, OPEN_DELAY_MS)
  }

  return {
    isOpen,
    notifySuccessfulExport,
    dismissNotNow: () => closeWithAction('not_now'),
    dismissFor60Days: () => closeWithAction('dismiss_60d'),
    markDonated: () => closeWithAction('donated'),
  }
}
```

- [ ] **Step 4: Run the hook tests and verify green**

Run:

```bash
npm test -- src/lib/hooks/useDonationPrompt.test.tsx
```

Expected:

```text
✓ 5 tests passed
```

- [ ] **Step 5: Commit the hook**

Run:

```bash
git add src/lib/hooks/useDonationPrompt.ts src/lib/hooks/useDonationPrompt.test.tsx
git commit -m "feat: add donation prompt controller hook"
```

## Task 4: Build and Test the Donation Prompt UI

**Files:**
- Create: `src/components/editor/DonationPrompt.tsx`
- Create: `src/components/editor/DonationPrompt.test.tsx`

- [ ] **Step 1: Write the failing component tests**

Create `src/components/editor/DonationPrompt.test.tsx`:

```tsx
import { fireEvent, render, screen } from '@testing-library/react'
import DonationPrompt from '@/components/editor/DonationPrompt'

describe('DonationPrompt', () => {
  const baseProps = {
    isOpen: true,
    isMobile: false,
    onNotNow: vi.fn(),
    onDismiss: vi.fn(),
    onSupport: vi.fn(),
  }

  it('renders the approved copy', () => {
    render(<DonationPrompt {...baseProps} />)

    expect(screen.getByText('Made something you like?')).toBeInTheDocument()
    expect(screen.getByText(/SpeechMeme is free to use\./)).toBeInTheDocument()
    expect(screen.getByText('No paywall. No ads. Just optional support.')).toBeInTheDocument()
  })

  it('calls support handler from the CTA', () => {
    render(<DonationPrompt {...baseProps} />)
    fireEvent.click(screen.getByRole('button', { name: 'Support with a tiny cake 🍰' }))
    expect(baseProps.onSupport).toHaveBeenCalledTimes(1)
  })

  it('closes as not now when clicking the backdrop', () => {
    render(<DonationPrompt {...baseProps} />)
    fireEvent.click(screen.getByTestId('donation-prompt-backdrop'))
    expect(baseProps.onNotNow).toHaveBeenCalledTimes(1)
  })

  it('calls dismiss handler from the dismissal action', () => {
    render(<DonationPrompt {...baseProps} />)
    fireEvent.click(screen.getByRole('button', { name: "Don't show again" }))
    expect(baseProps.onDismiss).toHaveBeenCalledTimes(1)
  })
})
```

- [ ] **Step 2: Run the component tests and verify red**

Run:

```bash
npm test -- src/components/editor/DonationPrompt.test.tsx
```

Expected:

```text
FAIL
Error: Failed to resolve import "@/components/editor/DonationPrompt"
```

- [ ] **Step 3: Write the minimal component implementation**

Create `src/components/editor/DonationPrompt.tsx`:

```tsx
'use client'

import { useEffect, useRef } from 'react'

interface DonationPromptProps {
  isOpen: boolean
  isMobile: boolean
  onSupport: () => void
  onNotNow: () => void
  onDismiss: () => void
}

export default function DonationPrompt({
  isOpen,
  isMobile,
  onSupport,
  onNotNow,
  onDismiss,
}: DonationPromptProps) {
  const primaryButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen) return
    primaryButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onNotNow()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onNotNow])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Close donation prompt"
        data-testid="donation-prompt-backdrop"
        className="absolute inset-0 bg-black/40"
        onClick={onNotNow}
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="donation-prompt-title"
        className={[
          'relative w-full border border-white/10 bg-[#17181c] text-white shadow-2xl',
          isMobile
            ? 'rounded-t-2xl px-5 pb-6 pt-5 min-h-[35vh] max-h-[45vh]'
            : 'max-w-[420px] rounded-2xl px-6 py-6',
        ].join(' ')}
      >
        <h2 id="donation-prompt-title" className="text-xl font-semibold">
          Made something you like?
        </h2>
        <p className="mt-3 text-sm text-gray-200">
          SpeechMeme is free to use. If it made you smile, you can support it with a tiny cake 🍰
        </p>
        <p className="mt-2 text-xs uppercase tracking-[0.2em] text-gray-400">
          No paywall. No ads. Just optional support.
        </p>

        <div className="mt-5 flex flex-col gap-3">
          <button ref={primaryButtonRef} type="button" className="btn-primary w-full justify-center" onClick={onSupport}>
            Support with a tiny cake 🍰
          </button>
          <button type="button" className="btn-secondary btn-outline w-full justify-center" onClick={onNotNow}>
            Not now
          </button>
          <button type="button" className="text-sm text-gray-300 underline underline-offset-4" onClick={onDismiss}>
            Don't show again
          </button>
        </div>
      </section>
    </div>
  )
}
```

- [ ] **Step 4: Run the component tests and verify green**

Run:

```bash
npm test -- src/components/editor/DonationPrompt.test.tsx
```

Expected:

```text
✓ 4 tests passed
```

- [ ] **Step 5: Commit the prompt UI**

Run:

```bash
git add src/components/editor/DonationPrompt.tsx src/components/editor/DonationPrompt.test.tsx
git commit -m "feat: add donation prompt UI"
```

## Task 5: Integrate the Prompt Into Export Success Flow

**Files:**
- Modify: `src/components/editor/EditorExportActions.tsx`

- [ ] **Step 1: Write the failing integration test**

Extend `src/components/editor/DonationPrompt.test.tsx` or add a new integration-focused test to `src/lib/hooks/useDonationPrompt.test.tsx`:

```tsx
it('does not open immediately before the delay elapses', () => {
  vi.useFakeTimers()
  const { result } = renderHook(() => useDonationPrompt())

  act(() => {
    result.current.notifySuccessfulExport()
    vi.advanceTimersByTime(999)
  })

  expect(result.current.isOpen).toBe(false)

  act(() => {
    vi.advanceTimersByTime(1)
  })

  expect(result.current.isOpen).toBe(true)
  vi.useRealTimers()
})
```

Run:

```bash
npm test -- src/lib/hooks/useDonationPrompt.test.tsx
```

Expected:

```text
FAIL
Expected false to be true after timer boundary behavior is not implemented correctly
```

- [ ] **Step 2: Integrate the hook and prompt in the export actions component**

Update `src/components/editor/EditorExportActions.tsx`:

```tsx
import DonationPrompt from './DonationPrompt'
import { useDonationPrompt } from '@/lib/hooks/useDonationPrompt'
import { useIsSmallScreen } from '@/lib/hooks/useMedia'
```

Add the controller state near the top of the component:

```tsx
  const donationPrompt = useDonationPrompt()
  const isMobilePrompt = useIsSmallScreen(true)
```

Call it only on successful file export:

```tsx
      downloadImage(result)
      donationPrompt.notifySuccessfulExport()
      success(`PNG downloaded! ${(result.size / 1024).toFixed(1)}KB`)
```

```tsx
      downloadImage(result)
      donationPrompt.notifySuccessfulExport()
      success(`Static GIF exported! ${(result.size / 1024).toFixed(1)}KB`)
```

Render the prompt at the bottom of the returned JSX:

```tsx
      <DonationPrompt
        isOpen={donationPrompt.isOpen}
        isMobile={isMobilePrompt}
        onSupport={() => {
          window.open('https://ko-fi.com/alfahaha', '_blank', 'noopener,noreferrer')
          donationPrompt.markDonated()
        }}
        onNotNow={donationPrompt.dismissNotNow}
        onDismiss={donationPrompt.dismissFor60Days}
      />
```

Do not add donation logic to `handlePNGCopy`.

- [ ] **Step 3: Run focused tests and verify green**

Run:

```bash
npm test -- src/lib/store/donationPrompt.test.ts src/lib/hooks/useDonationPrompt.test.tsx src/components/editor/DonationPrompt.test.tsx
```

Expected:

```text
all donation prompt tests pass
```

- [ ] **Step 4: Run lint and build verification**

Run:

```bash
npm run lint
npm run build
```

Expected:

```text
eslint exits 0
next build exits 0
```

- [ ] **Step 5: Commit the integrated feature**

Run:

```bash
git add src/components/editor/EditorExportActions.tsx
git commit -m "feat: show donation prompt after successful export"
```

## Task 6: Manual QA Against the Spec

**Files:**
- Modify: none

- [ ] **Step 1: Run the local app**

Run:

```bash
npm run dev
```

Expected:

```text
local Next.js dev server starts successfully
```

- [ ] **Step 2: Verify the PNG path manually**

Manual script:

```text
Upload an image -> click Download PNG -> confirm file download succeeds -> wait ~1 second -> confirm donation prompt appears.
```

Expected:

```text
download succeeds and prompt appears after delay
```

- [ ] **Step 3: Verify the GIF path manually**

Manual script:

```text
Upload an image -> click Export Static GIF -> confirm file download succeeds -> wait ~1 second -> confirm donation prompt appears.
```

Expected:

```text
download succeeds and prompt appears after delay
```

- [ ] **Step 4: Verify suppression behavior manually**

Manual script:

```text
1. Click Not now and inspect localStorage/sessionStorage.
2. Refresh the page in the same tab and confirm no prompt appears again.
3. Clear sessionStorage only, export again, and confirm the 14 day cooldown still suppresses.
4. Repeat with Don't show again and CTA click to confirm 60/120 day cooldown values.
```

Expected:

```text
storage matches the approved spec and prompt suppression is consistent
```

- [ ] **Step 5: Commit if any QA-only fixes were needed**

Run:

```bash
git add -A
git commit -m "fix: polish donation prompt qa issues"
```

Only run this step if QA uncovered implementation changes.

## Self-Review

### Spec coverage

- Trigger only after successful file export: covered in Task 5.
- Exclude `Copy PNG`: covered in Task 5.
- Use `localStorage` for persistent state: covered in Task 2.
- Use session suppression to avoid repeat prompts in current session: covered in Task 2 and Task 3.
- Delay prompt by about 1 second: covered in Task 3 and Task 5.
- Desktop modal and mobile bottom sheet: covered in Task 4 and Task 5.
- Overlay and `Esc` behave like `Not now`: covered in Task 4.
- CTA opens Ko-fi in a new tab: covered in Task 5.
- No analytics in this version: respected across all tasks.

### Placeholder scan

No `TODO`, `TBD`, or implicit "handle later" steps remain. Each task has explicit file targets, commands, and code direction.

### Type consistency

- Storage action names are consistent: `not_now`, `dismiss_60d`, `donated`.
- Hook action names are consistent: `dismissNotNow`, `dismissFor60Days`, `markDonated`.
- Session key and storage key names are consistent across tasks.

