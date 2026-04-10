# SpeechMeme Donation Prompt Design

Date: 2026-04-10
Status: Drafted for review

## Summary

Add a lightweight Ko-fi support prompt that can appear after a user's first eligible successful file export on the current device/browser, with future visibility controlled by cooldown rules. "Successful export" means `Download PNG` or `Export Static GIF` completed successfully. `Copy PNG` does not count.

The implementation should attach to the existing client-side editor flow without modifying Fabric export internals. The feature should be optional, dismissible, and frequency-limited through browser storage.

## Current Project Context

The current export UX is centered in [`src/components/editor/EditorExportActions.tsx`](/Users/macscorpio/Documents/ai工具站/speech-meme/src/components/editor/EditorExportActions.tsx).

Current relevant behavior:

- `Download PNG` and `Export Static GIF` already have explicit success handlers.
- Success feedback uses the existing toast system.
- Platform detection utilities already exist for responsive/browser-specific behavior.
- Settings already use `localStorage`, so a small amount of client-side persistence matches the current architecture.

This means the donation prompt can be implemented as a UI concern layered on top of export success, not as part of export generation itself.

## Goals

- Ask for optional support only after value has been delivered.
- Keep the editor fully free and uninterrupted.
- Avoid repeated prompting.
- Preserve current export success flow and current-page state.
- Open Ko-fi in a new tab only.

## Non-Goals

- No paywall or gated feature.
- No change to copy flow.
- No backend persistence.
- No analytics or event instrumentation in this version.
- No change to export formats or core editor workflow.

## Product Rules

### Eligible success event

An export is eligible only when one of these actions succeeds:

- `Download PNG`
- `Export Static GIF`

This excludes:

- `Copy PNG`
- failed export attempts
- cancelled export attempts

### Display conditions

Show the prompt only when all conditions are true:

1. A qualifying export just succeeded.
2. The device/browser has not been suppressed by cooldown.
3. The prompt has not already been dismissed in the current browser session.
4. The prompt is not already scheduled or open.

### Suppression rules

Do not show the prompt when any of these are true:

- export failed
- user closed prompt earlier in the same session
- `nextEligibleAt` exists and is in the future

### Cooldown behavior

The approved implementation model is:

- First eligible successful export can trigger the prompt.
- Future prompt eligibility is controlled entirely by cooldown state.

Cooldowns:

- `Not now`: suppress for 14 days
- `Don't show again`: suppress for 60 days
- Ko-fi CTA click: suppress for 120 days

This intentionally replaces the contradictory interpretation of "show only once ever." The storage model still records whether the prompt has been shown before, but future visibility is governed by cooldown windows.

## Storage Design

Two layers of storage are required.

### Persistent browser state

Use `localStorage` for long-lived prompt state.

Key: `sm_donation_prompt_state`

Shape:

```json
{
  "hasShown": true,
  "lastShownAt": "2026-04-10T12:34:56.000Z",
  "nextEligibleAt": "2026-05-24T12:34:56.000Z",
  "lastAction": "not_now"
}
```

Allowed `lastAction` values:

- `not_now`
- `dismiss_60d`
- `donated`

Use a separate counter key for successful file exports.

Key: `sm_export_success_count`

Behavior:

- increment only after successful `Download PNG` or `Export Static GIF`
- do not increment on `Copy PNG`

### Session-only state

Use `sessionStorage` to prevent repeated prompting inside the same tab session.

Key: `sm_donation_prompt_session_closed`

Behavior:

- set to `true` when the prompt is closed by overlay click, `Esc`, `Not now`, `Don't show again`, or CTA click
- prevents repeated display after refresh during the same session

This matches the requirement that the prompt should not reappear again in the same session after dismissal.

## Proposed Architecture

Use a small three-part implementation.

### 1. Storage utility

Add a dedicated utility under `src/lib/store/` for:

- reading and validating stored prompt state
- incrementing export success count
- checking eligibility
- computing cooldown deadlines
- writing `hasShown`, `lastShownAt`, `nextEligibleAt`, and `lastAction`
- reading/writing session suppression

Reasoning:

- keeps time logic out of UI components
- avoids scattering magic numbers like 14/60/120 across the editor
- fits current project pattern of storage utilities

### 2. Prompt controller hook

Add a client hook under `src/lib/hooks/` or colocated with the component.

Responsibilities:

- expose `notifySuccessfulExport()`
- delay prompt open by 1000ms
- ignore duplicate calls while open or already scheduled
- consult storage utility before opening
- provide action handlers for `not_now`, `dismiss_60d`, and `donated`

Reasoning:

- `EditorExportActions` should stay focused on export actions
- timing and state transitions are easier to reason about in one place

### 3. UI component

Add a standalone prompt component under `src/components/editor/`.

Responsibilities:

- render desktop modal or mobile bottom sheet
- render prompt content and action buttons
- handle overlay click and `Esc`
- never navigate current page

Reasoning:

- this interaction is materially different from Toast
- easier to test and style separately

## Integration Point

Integrate only in [`src/components/editor/EditorExportActions.tsx`](/Users/macscorpio/Documents/ai工具站/speech-meme/src/components/editor/EditorExportActions.tsx).

Behavior:

- after successful `Download PNG`, call `notifySuccessfulExport()`
- after successful `Export Static GIF`, call `notifySuccessfulExport()`
- do nothing in `Copy PNG`

Do not place this logic in Fabric export utilities. Export utilities should remain pure data/export helpers.

## UI Specification

### Content

Title:

`Made something you like?`

Body:

`SpeechMeme is free to use. If it made you smile, you can support it with a tiny cake 🍰`

Helper:

`No paywall. No ads. Just optional support.`

Primary CTA:

`Support with a tiny cake 🍰`

Secondary CTA:

`Not now`

Dismiss action:

`Don't show again`

Ko-fi URL:

`https://ko-fi.com/alfahaha`

### Visual refinement addendum

The prompt should keep the existing dark + purple brand direction, but increase separation from the editor background and improve reading comfort.

Design intent:

- preserve the lightweight, optional tone
- make the prompt visually legible in one glance
- improve CTA clarity without making the modal feel aggressive
- avoid changing any surrounding editor styles

### Overlay treatment

The backdrop should create a clear focus shift.

- overlay target: approximately `rgba(0, 0, 0, 0.55)`
- add subtle background blur: about `6px`
- keep overlay click behavior unchanged

This backdrop is not decorative. It must visibly suppress the busy editor UI behind it.

### Modal surface

The card should be visually brighter and denser than the editor background.

- use a dark solid surface with a very subtle gradient bias, for example from `#1a1a2e` to `#22223b`, or a close equivalent
- add a low-contrast border around `rgba(255,255,255,0.08)`
- use a deep shadow around `0 20px 60px rgba(0,0,0,0.6)`
- retain rounded corners, but favor a clean, stable modal rather than a glass effect

### Typography and spacing

The prompt should read in three clear layers: title, explanation, action.

Title:

- prefix with a small `🍰`
- desktop target around `20px`, weight `600`, line height `1.3`

Body:

- target around `14px`
- line height around `1.6`
- use slightly softened white text, roughly 80% opacity

Helper text:

- sentence case only, not all caps
- keep the text as `No paywall. No ads. Just optional support.`
- target around `12px`
- use lighter emphasis, roughly 50% opacity

Spacing rhythm:

- card padding around `20px 20px 18px` on desktop
- title to body: `8px`
- body to helper: `6px`
- helper to primary CTA: `16px`
- primary CTA to secondary CTA: `10px`
- secondary CTA to dismiss link: `6px`

### CTA styling

The primary CTA should feel clearly clickable, but not like a monetization trap.

- use a brighter purple gradient, for example `linear-gradient(135deg, #6C63FF, #8A7DFF)`
- button height around `44px`
- border radius around `10px`
- add a short motion transition around `0.2s ease`
- on hover, allow only subtle lift and glow:
  - `translateY(-1px)`
  - purple glow around `0 6px 20px rgba(108,99,255,0.4)`
- keep label text unchanged: `Support with a tiny cake 🍰`

### Secondary actions

Action hierarchy must remain clear:

- primary CTA: strongest visual weight
- `Not now`: weaker filled or outlined button with full width alignment
- `Don't show again`: lowest-emphasis text link

The dismiss link should remain easy to find, but it must not compete visually with the primary CTA.

### Desktop behavior

- centered modal card
- max width `420px`
- rounded corners `16px`
- stronger darkened backdrop with blur
- clicking backdrop closes as `Not now`

### Mobile behavior

- bottom sheet
- roughly 35% to 45% viewport height
- not full-screen
- backdrop tap closes as `Not now`
- reuse the same content hierarchy, spacing rhythm, and CTA treatment as desktop

### Accessibility behavior

- `Esc` closes as `Not now`
- focus should move into the prompt when opened
- primary and dismissal controls must be keyboard reachable
- CTA link must use `target="_blank"` and `rel="noopener noreferrer"`

## Interaction Rules

### CTA click

When user clicks support CTA:

1. open Ko-fi in a new tab
2. close prompt
3. set local persistent state:
   - `hasShown = true`
   - `lastShownAt = now`
   - `lastAction = donated`
   - `nextEligibleAt = now + 120 days`
4. mark session as closed

### Not now

When user clicks `Not now`:

1. close prompt
2. set local persistent state:
   - `hasShown = true`
   - `lastShownAt = now`
   - `lastAction = not_now`
   - `nextEligibleAt = now + 14 days`
3. mark session as closed

### Don't show again

When user clicks `Don't show again`:

1. close prompt
2. set local persistent state:
   - `hasShown = true`
   - `lastShownAt = now`
   - `lastAction = dismiss_60d`
   - `nextEligibleAt = now + 60 days`
3. mark session as closed

### Overlay click / Esc

Treat exactly the same as `Not now`.

## Edge Cases

- Multiple rapid successful exports: show at most one prompt because the controller must ignore duplicate triggers while a prompt is scheduled or open.
- Refresh during same session after dismissal: do not re-open because `sessionStorage` suppression is set.
- Private/incognito browsing: repeated prompting across sessions is acceptable because storage persistence is not guaranteed.
- Ko-fi load failure: no impact on editor state or export success.
- `localStorage` unavailable: fail closed by not showing repeatedly within the same open component lifecycle; do not block export flow.

## Error Handling

- Storage read/write failures should be swallowed with `console.warn`, not surfaced to the user.
- Prompt failures must never block export success toast or file download.
- If popup blockers interfere with opening Ko-fi, the prompt still closes and cooldown is still written only if the CTA handler is invoked.

## Testing Scope

### Manual acceptance checks

1. First successful `Download PNG` shows prompt after about 1 second.
2. First successful `Export Static GIF` also shows prompt after about 1 second.
3. `Copy PNG` never triggers prompt.
4. CTA opens `https://ko-fi.com/alfahaha` in a new tab.
5. `Not now` suppresses for 14 days.
6. `Don't show again` suppresses for 60 days.
7. CTA click suppresses for 120 days.
8. Closing with backdrop or `Esc` behaves like `Not now`.
9. Current session never shows the prompt again after it has been closed.
10. Desktop renders modal.
11. Mobile renders bottom sheet.
12. Export flow remains usable even if prompt logic fails.

### Suggested implementation verification

- add unit coverage for storage utility if the project already has a test harness later
- otherwise verify manually via DevTools storage inspection

## Files Expected To Change In Implementation

- `src/components/editor/EditorExportActions.tsx`
- `src/components/editor/DonationPrompt.tsx`
- `src/lib/store/donationPrompt.ts`
- optional: `src/lib/hooks/useDonationPrompt.ts`

## Out of Scope For This Iteration

- analytics
- server-side tracking
- A/B testing
- separate donation entry points outside export success
- changes to landing pages or footer donation links

## Implementation Recommendation

Proceed with a dedicated storage utility, a small controller hook, and a standalone `DonationPrompt` component, integrated only from `EditorExportActions`. This is the simplest design that remains maintainable and stable inside the current codebase.
