# Donation Prompt UI Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Upgrade the donation prompt’s visual hierarchy, readability, and CTA feedback while keeping all existing donation logic and behavior unchanged.

**Architecture:** Keep the change isolated to the existing prompt component and its tests. Preserve the current portal-based rendering, open/close behavior, and storage flow, and restyle only the prompt overlay, card, typography, spacing, and button hierarchy according to the approved design addendum.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS, Vitest, Testing Library

---

## File Map

- Create: `docs/superpowers/plans/2026-04-10-donation-prompt-ui-refresh.md`
  - Implementation plan for the prompt-only UI refresh.
- Modify: `src/components/editor/DonationPrompt.tsx`
  - Apply the approved overlay, card, typography, spacing, and CTA styling refinements.
- Modify: `src/components/editor/DonationPrompt.test.tsx`
  - Add targeted assertions for the refreshed title, helper text case, overlay treatment, and CTA hierarchy.

## Task 1: Lock the Refined Prompt UI in Tests

**Files:**
- Modify: `src/components/editor/DonationPrompt.test.tsx`

- [ ] **Step 1: Write the failing tests for the approved visual structure**

Update `src/components/editor/DonationPrompt.test.tsx` to add these assertions:

```tsx
  it('renders the refined title and helper copy', () => {
    render(<DonationPrompt {...baseProps} />)

    expect(
      screen.getByRole('heading', { name: '🍰 Made something you like?' }),
    ).toBeInTheDocument()
    expect(screen.getByText('No paywall. No ads. Just optional support.')).toBeInTheDocument()
    expect(screen.queryByText('NO PAYWALL. NO ADS. JUST OPTIONAL SUPPORT.')).not.toBeInTheDocument()
  })

  it('uses the stronger blurred backdrop treatment', () => {
    render(<DonationPrompt {...baseProps} />)

    expect(screen.getByTestId('donation-prompt-backdrop')).toHaveClass('bg-black/55')
    expect(screen.getByTestId('donation-prompt-backdrop')).toHaveClass('backdrop-blur-[6px]')
  })

  it('renders the primary CTA with the refreshed emphasis classes', () => {
    render(<DonationPrompt {...baseProps} />)

    expect(screen.getByRole('button', { name: 'Support with a tiny cake 🍰' })).toHaveClass('h-11')
    expect(screen.getByRole('button', { name: 'Support with a tiny cake 🍰' })).toHaveClass('rounded-[10px]')
    expect(screen.getByRole('button', { name: 'Support with a tiny cake 🍰' })).toHaveClass('bg-[linear-gradient(135deg,#6C63FF,#8A7DFF)]')
  })
```

- [ ] **Step 2: Run the prompt test and verify red**

Run:

```bash
npm test -- src/components/editor/DonationPrompt.test.tsx
```

Expected:

```text
FAIL
Unable to find heading "🍰 Made something you like?" and/or missing refreshed class assertions
```

- [ ] **Step 3: Commit the failing-test checkpoint only after implementation is green**

Do not commit in red state. The commit for this task happens after Step 4.

- [ ] **Step 4: Run the same test again after implementation and verify green**

Run:

```bash
npm test -- src/components/editor/DonationPrompt.test.tsx
```

Expected:

```text
all DonationPrompt tests pass
```

- [ ] **Step 5: Commit the prompt UI test updates**

Run:

```bash
git add src/components/editor/DonationPrompt.test.tsx src/components/editor/DonationPrompt.tsx
git commit -m "feat: refine donation prompt visual hierarchy"
```

## Task 2: Implement the Refined Prompt Surface and CTA

**Files:**
- Modify: `src/components/editor/DonationPrompt.tsx`

- [ ] **Step 1: Apply the stronger overlay and card surface styling**

Update the prompt wrapper and surface in `src/components/editor/DonationPrompt.tsx` to this shape:

```tsx
  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end justify-center px-4 sm:items-center sm:px-6">
      <button
        type="button"
        aria-label="Close donation prompt"
        data-testid="donation-prompt-backdrop"
        className="absolute inset-0 bg-black/55 backdrop-blur-[6px]"
        onClick={onNotNow}
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="donation-prompt-title"
        className={[
          'relative z-10 w-full border border-white/8 text-white shadow-[0_20px_60px_rgba(0,0,0,0.6)]',
          'bg-[linear-gradient(145deg,#1a1a2e,#22223b)]',
          isMobile
            ? 'min-h-[35vh] max-h-[45vh] rounded-t-2xl px-5 pb-6 pt-5'
            : 'max-w-[420px] rounded-2xl px-5 pb-[18px] pt-5',
        ].join(' ')}
      >
```

- [ ] **Step 2: Apply the approved typography, spacing, and hierarchy**

Update the content block to this structure:

```tsx
        <div className="space-y-0">
          <h2 id="donation-prompt-title" className="text-[20px] font-semibold leading-[1.3] tracking-[-0.01em]">
            🍰 Made something you like?
          </h2>

          <p className="mt-2 text-[14px] leading-[1.6] text-white/80">
            SpeechMeme is free to use. If it made you smile, you can support it with a tiny cake 🍰
          </p>

          <p className="mt-1.5 text-xs leading-5 text-white/50">
            No paywall. No ads. Just optional support.
          </p>
        </div>
```

- [ ] **Step 3: Refresh the primary and secondary action styling**

Update the action block to this structure:

```tsx
        <div className="mt-4 flex flex-col gap-2.5">
          <button
            ref={primaryButtonRef}
            type="button"
            className={[
              'flex h-11 w-full items-center justify-center rounded-[10px] px-4 text-[15px] font-semibold tracking-[0.2px] text-white',
              'bg-[linear-gradient(135deg,#6C63FF,#8A7DFF)]',
              'shadow-[0_10px_30px_rgba(108,99,255,0.28)] transition-all duration-200 ease-out',
              'hover:-translate-y-px hover:shadow-[0_6px_20px_rgba(108,99,255,0.4)]',
            ].join(' ')}
            onClick={onSupport}
          >
            Support with a tiny cake 🍰
          </button>

          <button
            type="button"
            className="flex h-11 w-full items-center justify-center rounded-[10px] border border-white/12 bg-white/[0.03] px-4 text-[15px] font-medium text-white/92 transition-colors duration-200 hover:bg-white/[0.06]"
            onClick={onNotNow}
          >
            Not now
          </button>

          <button
            type="button"
            className="mt-0.5 text-sm text-white/70 underline decoration-white/35 underline-offset-4 transition-colors duration-200 hover:text-white"
            onClick={onDismiss}
          >
            Don&apos;t show again
          </button>
        </div>
```

- [ ] **Step 4: Keep the portal, focus, and close behavior unchanged**

Verify that these parts remain intact after styling work:

```tsx
  const primaryButtonRef = useRef<HTMLButtonElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    return () => setMounted(false)
  }, [])

  useEffect(() => {
    if (!mounted || !isOpen) return

    primaryButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onNotNow()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mounted, isOpen, onNotNow])
```

This task is a UI-only refresh. Do not alter CTA behavior, storage, cooldown, or portal target.

- [ ] **Step 5: Run the targeted prompt tests and verify green**

Run:

```bash
npm test -- src/components/editor/DonationPrompt.test.tsx
```

Expected:

```text
all DonationPrompt tests pass, including the new refined-style assertions
```

## Task 3: Verify No Behavioral Regression in the Export Flow

**Files:**
- Modify: none

- [ ] **Step 1: Run the full donation prompt test suite**

Run:

```bash
npm test -- src/lib/store/donationPrompt.test.ts src/lib/hooks/useDonationPrompt.test.tsx src/components/editor/DonationPrompt.test.tsx src/components/editor/EditorExportActions.test.tsx
```

Expected:

```text
all donation prompt tests pass
```

- [ ] **Step 2: Run lint and build**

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

- [ ] **Step 3: Manually verify the prompt hierarchy in the browser**

Manual script:

```text
1. Export PNG or static GIF successfully.
2. Confirm the background is visibly darker and softly blurred.
3. Confirm the modal card reads as a brighter, floating layer.
4. Confirm the title begins with 🍰.
5. Confirm helper text is sentence case, not all caps.
6. Confirm the primary CTA is visually strongest and lifts slightly on hover.
7. Confirm Not now and Don’t show again remain available but visually weaker.
8. Confirm the prompt still portals to the page layer and no longer jitters relative to the toolbar.
```

Expected:

```text
visual refresh is visible and existing prompt behavior remains intact
```

- [ ] **Step 4: Commit only if Task 2 changes were not already committed**

Run:

```bash
git add src/components/editor/DonationPrompt.tsx src/components/editor/DonationPrompt.test.tsx
git commit -m "feat: polish donation prompt ui"
```

Skip this step if the Task 1 commit already contains the final code.

## Self-Review

### Spec coverage

- Stronger darkened backdrop with blur: covered in Task 2 Step 1.
- Brighter, denser modal surface: covered in Task 2 Step 1.
- Title emoji, sentence-case helper, improved typography: covered in Task 1 Step 1 and Task 2 Step 2.
- Refined spacing rhythm: covered in Task 2 Step 2 and Task 2 Step 3.
- Stronger CTA contrast and hover feedback: covered in Task 1 Step 1 and Task 2 Step 3.
- Keep behavior unchanged outside the prompt: covered in Task 2 Step 4 and Task 3.

### Placeholder scan

No placeholders remain. Each task names exact files, commands, and implementation snippets.

### Type consistency

- `DonationPrompt` props remain unchanged across all tasks.
- `onSupport`, `onNotNow`, and `onDismiss` stay consistent.
- `isMobile`, `isOpen`, and portal behavior remain unchanged.
