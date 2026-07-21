# AdSense Compliance Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make SpeechMeme's privacy disclosures, Google CMP integration, copyright terms, example assets, and ad-free routes satisfy the approved AdSense compliance design.

**Architecture:** Split public pages between two Next.js route groups with separate root documents: the ad-eligible document server-renders the standard AdSense tag in `<head>`, while Privacy and Editor use a no-ad document. Keep shared metadata and shell behavior in focused modules, use Google's `googlefc.callbackQueue` and `showRevocationMessage()` for the Footer control, and make publication of each example conditional on an approved provenance entry.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, Vitest, Testing Library, Cloudflare Pages static output, Google AdSense Privacy & Messaging API.

---

## File Map

- Create `src/components/layout/SiteDocument.tsx`: shared `<html>`, metadata, analytics, header, footer, and body shell for both root layouts.
- Create `src/app/(ads)/layout.tsx`: ad-eligible root document with server-rendered AdSense tag.
- Create `src/app/(no-ads)/layout.tsx`: root document without AdSense for Privacy and Editor.
- Move public page directories into `(ads)` or `(no-ads)` without changing route URLs.
- Modify `src/components/seo/GoogleAdSense.tsx`: output a native asynchronous script element instead of `next/script` client injection.
- Modify `src/components/seo/GoogleAdSense.test.tsx`: assert the standard tag attributes and empty-client behavior.
- Create `src/components/privacy/PrivacyChoices.tsx`: Google CMP revocation control.
- Create `src/components/privacy/PrivacyChoices.test.tsx`: API-ready, immediate-ready, and unavailable-path tests.
- Modify `src/components/ui/Footer.tsx`: consistent legal navigation and Privacy Choices.
- Modify `src/app/(no-ads)/privacy/page.tsx`: six-module Privacy Policy.
- Modify `src/app/(ads)/terms/page.tsx`: copyright and complaint terms.
- Create `src/app/(no-ads)/privacy/page.test.tsx`: required disclosure assertions.
- Create `src/app/(ads)/terms/page.test.tsx`: required terms assertions.
- Create `docs/asset-provenance.md`: auditable source and license ledger.
- Modify `src/lib/content/examples.json`: reference only replacement assets with approved ledger entries.
- Replace `public/examples/editor/*` and `public/examples/preview/*`: neutral original examples.
- Modify `src/lib/content/examples.ts`: expose provenance status and reject unapproved examples.
- Create `src/lib/content/examples.test.ts`: verify all published examples have approved provenance.
- Modify `public/_headers`: preserve CMP/CSP support while adding only origins proven necessary during the live test.

### Task 1: Make the AdSense tag server-rendered

**Files:**
- Modify: `src/components/seo/GoogleAdSense.tsx`
- Modify: `src/components/seo/GoogleAdSense.test.tsx`

- [ ] **Step 1: Replace the current positive test with a head-tag contract**

```tsx
it('renders the standard asynchronous AdSense tag', () => {
  const { container } = render(
    <GoogleAdSense client="ca-pub-1795894285291235" />,
  )
  const script = container.querySelector('script')
  expect(script).toHaveAttribute('async')
  expect(script).toHaveAttribute('crossorigin', 'anonymous')
  expect(script).toHaveAttribute(
    'src',
    'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1795894285291235',
  )
})
```

- [ ] **Step 2: Run the focused test and verify failure**

Run: `npm test -- src/components/seo/GoogleAdSense.test.tsx`

Expected: FAIL because the current `next/script` component does not render the required native-script contract under the test renderer.

- [ ] **Step 3: Implement the native tag**

```tsx
interface GoogleAdSenseProps {
  client: string
}

export default function GoogleAdSense({ client }: GoogleAdSenseProps) {
  if (!client) return null

  return (
    <script
      id="google-adsense"
      async
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
    />
  )
}
```

- [ ] **Step 4: Run the focused test**

Run: `npm test -- src/components/seo/GoogleAdSense.test.tsx`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/seo/GoogleAdSense.tsx src/components/seo/GoogleAdSense.test.tsx
git commit -m "fix: server render the AdSense tag"
```

### Task 2: Split ad and no-ad root documents

**Files:**
- Create: `src/components/layout/SiteDocument.tsx`
- Create: `src/app/(ads)/layout.tsx`
- Create: `src/app/(no-ads)/layout.tsx`
- Delete: `src/app/layout.tsx`
- Move: `src/app/page.tsx` and informational page directories to `src/app/(ads)/`
- Move: `src/app/privacy/` and `src/app/editor/` to `src/app/(no-ads)/`

- [ ] **Step 1: Add a static-output verification script before moving routes**

Create `scripts/verify-ad-route-boundaries.mjs`:

```js
import fs from 'node:fs'

const read = (path) => fs.readFileSync(path, 'utf8')
const adsTag = 'pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'

for (const path of ['out/index.html', 'out/about/index.html', 'out/terms/index.html']) {
  if (!read(path).includes(adsTag)) throw new Error(`Missing AdSense tag: ${path}`)
}

for (const path of ['out/privacy/index.html', 'out/editor/index.html']) {
  if (read(path).includes(adsTag)) throw new Error(`Unexpected AdSense tag: ${path}`)
}
```

- [ ] **Step 2: Run the current build and verify the boundary check fails**

Run: `npm run build && node scripts/verify-ad-route-boundaries.mjs`

Expected: FAIL because `/privacy/` and `/editor/` currently inherit the global AdSense preload/tag data.

- [ ] **Step 3: Extract the shared root document**

`SiteDocument` receives `adsenseClient?: string` and `children`. It owns the current Inter font, exported metadata, GA/Clarity setup, JSON-LD, Header, Footer, and BackToTop. In `<head>` it renders the account metadata and `<GoogleAdSense>` only when `adsenseClient` is non-empty.

```tsx
export default function SiteDocument({
  children,
  adsenseClient = '',
}: {
  children: React.ReactNode
  adsenseClient?: string
}) {
  return (
    <html lang="en">
      <head>
        {adsenseClient ? <meta name="google-adsense-account" content={adsenseClient} /> : null}
        {adsenseClient ? <GoogleAdSense client={adsenseClient} /> : null}
        {/* Preserve the existing analytics, Clarity, and JSON-LD nodes. */}
      </head>
      <body className={inter.className}>
        {/* Preserve the existing tracker and shared site shell. */}
      </body>
    </html>
  )
}
```

- [ ] **Step 4: Add the two root layouts**

```tsx
// src/app/(ads)/layout.tsx
import SiteDocument, { siteMetadata } from '@/components/layout/SiteDocument'
export { siteMetadata as metadata }

export default function AdsLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDocument adsenseClient={process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? ''}>
      {children}
    </SiteDocument>
  )
}
```

```tsx
// src/app/(no-ads)/layout.tsx
import SiteDocument, { siteMetadata } from '@/components/layout/SiteDocument'
export { siteMetadata as metadata }

export default function NoAdsLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument>{children}</SiteDocument>
}
```

- [ ] **Step 5: Move routes without changing URL segments**

Move home, About, Examples, Terms, and all SEO landing pages into `(ads)`. Move Privacy and Editor into `(no-ads)`. Keep `manifest.ts`, `robots.ts`, and `sitemap.ts` at `src/app/`. Remove the former global layout after both root layouts exist.

- [ ] **Step 6: Build and verify output**

Run: `npm run build && node scripts/verify-ad-route-boundaries.mjs`

Expected: PASS; generated public URLs remain `/`, `/about/`, `/terms/`, `/privacy/`, and `/editor/`.

- [ ] **Step 7: Commit**

```bash
git add src/app src/components/layout scripts/verify-ad-route-boundaries.mjs
git commit -m "feat: exclude privacy and editor from AdSense"
```

### Task 3: Add the real Google CMP privacy control

**Files:**
- Create: `src/components/privacy/PrivacyChoices.tsx`
- Create: `src/components/privacy/PrivacyChoices.test.tsx`
- Modify: `src/components/ui/Footer.tsx`

- [ ] **Step 1: Write API-ready and fallback tests**

```tsx
it('opens the Google revocation message when available', async () => {
  const showRevocationMessage = vi.fn()
  window.googlefc = { callbackQueue: [], showRevocationMessage }
  render(<PrivacyChoices />)
  await userEvent.click(screen.getByRole('button', { name: 'Privacy Choices' }))
  expect(showRevocationMessage).toHaveBeenCalledOnce()
})

it('links to the privacy policy when the Google API is unavailable', () => {
  delete window.googlefc
  render(<PrivacyChoices />)
  expect(screen.getByRole('link', { name: 'Privacy Choices' })).toHaveAttribute('href', '/privacy/')
})
```

- [ ] **Step 2: Run the test and verify failure**

Run: `npm test -- src/components/privacy/PrivacyChoices.test.tsx`

Expected: FAIL because the component and `Window.googlefc` type do not exist.

- [ ] **Step 3: Implement the supported Google API path**

Declare a minimal `GoogleFc` type. On mount, initialize `window.googlefc.callbackQueue` and push a `CONSENT_API_READY` callback that marks the control ready. When ready, render a button calling `window.googlefc.showRevocationMessage()`. Until ready, render a normal `/privacy/` link with the same label. Do not create any modal.

- [ ] **Step 4: Add the control to the Footer and normalize legal links**

Use `/about/`, `mailto:hello@speechmeme.org`, `/privacy/`, and `/terms/`. Place `<PrivacyChoices />` alongside the legal links and keep the existing responsive styling.

- [ ] **Step 5: Run focused tests**

Run: `npm test -- src/components/privacy/PrivacyChoices.test.tsx src/components/seo/GoogleAdSense.test.tsx`

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/privacy src/components/ui/Footer.tsx
git commit -m "feat: add Google CMP privacy choices"
```

### Task 4: Rewrite Privacy and Terms

**Files:**
- Create: `src/app/(no-ads)/privacy/page.test.tsx`
- Create: `src/app/(ads)/terms/page.test.tsx`
- Modify: `src/app/(no-ads)/privacy/page.tsx`
- Modify: `src/app/(ads)/terms/page.tsx`

- [ ] **Step 1: Write disclosure tests**

Privacy assertions must find all six headings and the exact three required statements from the approved brief. Terms assertions must find `Your content`, `SpeechMeme templates and assets`, and `Copyright complaints`, plus the complaint requirements `relevant URL`, `description of the work`, and `contact details`.

- [ ] **Step 2: Run tests and verify failure**

Run: `npm test -- 'src/app/(no-ads)/privacy/page.test.tsx' 'src/app/(ads)/terms/page.test.tsx'`

Expected: FAIL because the current pages do not have the required structure.

- [ ] **Step 3: Implement the six-section Privacy Policy**

Use effective date `July 21, 2026`, `hello@speechmeme.org`, the exact required local-processing, third-party-services, and Google-ad-cookie sentences, and a link to `https://adssettings.google.com/`. Do not add extra legal-policy modules.

- [ ] **Step 4: Implement the Terms copyright sections**

State that users need rights to upload and distribute their work; SpeechMeme does not receive, store, or publish editor uploads; built-in assets are original, commercially permitted, or licensed; third-party character/brand rights are not granted; future public-library assets require source, license, and creation-date records; and valid complaints sent to `hello@speechmeme.org` are reviewed promptly.

- [ ] **Step 5: Run focused tests**

Run: `npm test -- 'src/app/(no-ads)/privacy/page.test.tsx' 'src/app/(ads)/terms/page.test.tsx'`

Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add 'src/app/(no-ads)/privacy' 'src/app/(ads)/terms'
git commit -m "docs: complete privacy and copyright terms"
```

### Task 5: Replace unverified examples and establish provenance

**Files:**
- Create: `docs/asset-provenance.md`
- Modify: `src/lib/content/examples.json`
- Modify: `src/lib/content/examples.ts`
- Create: `src/lib/content/examples.test.ts`
- Replace: `public/examples/editor/*`
- Replace: `public/examples/preview/*`

- [ ] **Step 1: Inventory every published example and current asset hash**

Run:

```bash
find public/examples -type f ! -name '.DS_Store' -print0 | sort -z | xargs -0 shasum -a 256
```

Record the output in the ledger's removal-history section. Do not mark existing images approved because the repository contains no source evidence.

- [ ] **Step 2: Write the publication-gate test**

```ts
it('publishes only examples with approved provenance', () => {
  for (const example of exampleTemplates) {
    expect(example.provenance.status).toBe('approved')
    expect(example.provenance.commercialUse).toBe(true)
    expect(example.provenance.evidence).not.toBe('')
    expect(example.provenance.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  }
})
```

- [ ] **Step 3: Run the test and verify failure**

Run: `npm test -- src/lib/content/examples.test.ts`

Expected: FAIL because examples do not yet carry provenance.

- [ ] **Step 4: Create replacement neutral scenes**

Generate a coherent set of original, brand-free square scenes for the existing reaction/dialogue use cases. Do not include recognizable characters, logos, entertainment/game properties, celebrity likenesses, or copied meme compositions. Save editor backgrounds as WebP and render their matching captioned previews through the existing template export path.

- [ ] **Step 5: Add explicit provenance data**

Extend `ExampleTemplate` with:

```ts
provenance: {
  source: 'SpeechMeme original'
  license: 'Owned project asset'
  commercialUse: true
  evidence: string
  createdAt: string
  status: 'approved'
}
```

Each JSON example references its ledger anchor in `evidence`. Rename titles/tags that imply a third-party platform only where the image or copy could suggest endorsement.

- [ ] **Step 6: Complete the ledger**

For every editor background and derivative preview, record repository paths, creation method/date, commercial-use approval, evidence anchor, and reviewer status. Include bubble styles, brand logo files, and the removed legacy-example hashes.

- [ ] **Step 7: Run example and application tests**

Run: `npm test -- src/lib/content/examples.test.ts && npm test`

Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add docs/asset-provenance.md src/lib/content/examples.ts src/lib/content/examples.json src/lib/content/examples.test.ts public/examples
git commit -m "content: replace examples with traceable originals"
```

### Task 6: Full verification and live-CMP handoff

**Files:**
- Modify only if evidence requires it: `public/_headers`

- [ ] **Step 1: Run formatting and static checks**

Run: `git diff --check && npm run lint`

Expected: both exit 0.

- [ ] **Step 2: Run all tests**

Run: `npm test`

Expected: all tests pass.

- [ ] **Step 3: Build and verify route boundaries**

Run: `npm run build && node scripts/verify-ad-route-boundaries.mjs`

Expected: build and boundary verifier pass; eligible HTML contains a real AdSense script tag, while Privacy and Editor do not contain the AdSense URL or account metadata.

- [ ] **Step 4: Audit required content**

Run:

```bash
rg -n "Google Analytics|Microsoft Clarity|Google AdSense|cookies|IP address|Ads Settings|hello@speechmeme.org" out/privacy/index.html
rg -n "Your content|templates and assets|Copyright complaints|relevant URL|contact details" out/terms/index.html
```

Expected: every required phrase is present in the generated pages.

- [ ] **Step 5: Deploy and run the forced CMP check**

After production deployment, open:

```text
https://speechmeme.org/?fc=alwaysshow&fctype=gdpr
```

Expected: the published Google CMP shows Consent, Do not consent, and Manage options. After making a choice, Footer `Privacy Choices` reopens the Google revocation message. Confirm `/privacy/` and `/editor/` do not request `adsbygoogle.js`.

- [ ] **Step 6: Commit any evidence-based CSP correction**

Only if the browser console identifies a blocked Google origin required by the CMP, add that exact origin to the narrowest CSP directive, rebuild, and repeat Step 5.

```bash
git add public/_headers
git commit -m "fix: allow required Google CMP origin"
```

- [ ] **Step 7: Record final repository state**

Run: `git status --short && git log -8 --oneline`

Expected: no unintended changes; implementation commits are visible and ordered by task.
