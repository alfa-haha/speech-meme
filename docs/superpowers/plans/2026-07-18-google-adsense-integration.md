# Google AdSense Integration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Connect SpeechMeme to Google AdSense publisher `pub-1795894285291235` with site verification, `ads.txt`, compatible security headers, accurate privacy disclosure, and no manually inserted editor ads.

**Architecture:** Load the AdSense bootstrap script once from the root layout, gated by a public build-time environment variable so tests and local development can omit it. Publish the authorized seller record through the existing static `public` directory and narrowly extend the Cloudflare Pages CSP for Google advertising origins. Auto ads, consent messaging, and `/editor/` exclusion remain dashboard configuration performed after deployment.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, Vitest, Cloudflare Pages static export

---

## File Map

- Create `src/components/seo/GoogleAdSense.tsx`: render the single AdSense loader when a valid client ID is configured.
- Create `src/components/seo/GoogleAdSense.test.tsx`: verify configured and unconfigured rendering behavior.
- Modify `src/app/layout.tsx`: mount the loader and publish the AdSense account metadata value.
- Create `public/ads.txt`: authorize the Google seller account.
- Modify `public/_headers`: allow only the additional origins required for AdSense delivery.
- Modify `src/app/privacy/page.tsx`: disclose advertising, cookies/local storage, consent, analytics, and local image-processing boundaries.
- Modify `.env.local`: add the local build-time AdSense client value; this file remains uncommitted because it is ignored.

### Task 1: Add the AdSense loader component

**Files:**
- Create: `src/components/seo/GoogleAdSense.tsx`
- Create: `src/components/seo/GoogleAdSense.test.tsx`

- [ ] **Step 1: Write the failing component tests**

```tsx
import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import GoogleAdSense from './GoogleAdSense'

vi.mock('next/script', () => ({
  default: ({ src, id }: { src?: string; id?: string }) => (
    <script data-testid="next-script" data-script-id={id} src={src} />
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
      'src',
      'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1795894285291235',
    )
    expect(script).toHaveAttribute('data-script-id', 'google-adsense')
  })
})
```

- [ ] **Step 2: Run the focused test and verify it fails**

Run:

```bash
npm test -- src/components/seo/GoogleAdSense.test.tsx
```

Expected: FAIL because `src/components/seo/GoogleAdSense.tsx` does not exist.

- [ ] **Step 3: Implement the minimal loader**

```tsx
import Script from 'next/script'

interface GoogleAdSenseProps {
  client: string
}

export default function GoogleAdSense({ client }: GoogleAdSenseProps) {
  if (!client) return null

  return (
    <Script
      id="google-adsense"
      async
      crossOrigin="anonymous"
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
    />
  )
}
```

- [ ] **Step 4: Run the focused test and verify it passes**

Run:

```bash
npm test -- src/components/seo/GoogleAdSense.test.tsx
```

Expected: 2 tests pass.

- [ ] **Step 5: Commit the loader and tests**

```bash
git add src/components/seo/GoogleAdSense.tsx src/components/seo/GoogleAdSense.test.tsx
git commit -m "feat: add AdSense loader"
```

### Task 2: Mount AdSense in the root document

**Files:**
- Modify: `src/app/layout.tsx`
- Modify: `.env.local` (ignored, do not stage)

- [ ] **Step 1: Import the loader and read the build-time client ID**

Add the import:

```tsx
import GoogleAdSense from '@/components/seo/GoogleAdSense'
```

Inside `RootLayout`, next to `GA_ID`, add:

```tsx
const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? ''
```

- [ ] **Step 2: Add account metadata and mount exactly one loader**

Inside `<head>`, add:

```tsx
{ADSENSE_CLIENT ? (
  <meta name="google-adsense-account" content={ADSENSE_CLIENT} />
) : null}
<GoogleAdSense client={ADSENSE_CLIENT} />
```

Do not add the loader to individual pages or inside the editor.

- [ ] **Step 3: Configure the local build value**

Add this line to `.env.local` without changing the existing GA value:

```dotenv
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-1795894285291235
```

- [ ] **Step 4: Run the component test and type-aware production build**

Run:

```bash
npm test -- src/components/seo/GoogleAdSense.test.tsx
npm run build
```

Expected: tests pass and the Next.js static export completes.

- [ ] **Step 5: Verify the generated root HTML contains one configured loader**

Run:

```bash
rg -o "pagead2.googlesyndication.com/pagead/js/adsbygoogle.js[^\"']*" out/index.html
```

Expected: one match containing `client=ca-pub-1795894285291235`.

- [ ] **Step 6: Commit the root integration**

```bash
git add src/app/layout.tsx
git commit -m "feat: load AdSense sitewide"
```

### Task 3: Publish ads.txt and extend the CSP

**Files:**
- Create: `public/ads.txt`
- Modify: `public/_headers`

- [ ] **Step 1: Add the authorized seller record**

Create `public/ads.txt` with exactly:

```text
google.com, pub-1795894285291235, DIRECT, f08c47fec0942fa0
```

- [ ] **Step 2: Extend CSP directives narrowly**

Update the existing `Content-Security-Policy` line so the corresponding directives include:

```text
script-src ... https://pagead2.googlesyndication.com https://fundingchoicesmessages.google.com;
img-src ... https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net;
connect-src ... https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://fundingchoicesmessages.google.com;
frame-src https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://fundingchoicesmessages.google.com;
```

Keep the existing allowed origins and retain:

```text
frame-ancestors 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests
```

- [ ] **Step 3: Build and verify static artifacts**

Run:

```bash
npm run build
test "$(cat out/ads.txt)" = "google.com, pub-1795894285291235, DIRECT, f08c47fec0942fa0"
rg "pagead2.googlesyndication.com|googleads.g.doubleclick.net|fundingchoicesmessages.google.com" out/_headers
```

Expected: build succeeds, the `test` command exits 0, and the required advertising origins appear in `out/_headers`.

- [ ] **Step 4: Commit seller authorization and security policy**

```bash
git add public/ads.txt public/_headers
git commit -m "feat: authorize AdSense delivery"
```

### Task 4: Correct the privacy disclosure

**Files:**
- Modify: `src/app/privacy/page.tsx`

- [ ] **Step 1: Preserve the local-editing promise and add accurate service disclosures**

Replace the privacy page body paragraphs with:

```tsx
<p className="text-gray-text leading-relaxed">
  SpeechMeme processes image editing and caption content locally in your browser. Images and the
  text you add to speech bubbles are not uploaded to SpeechMeme servers during the editing
  workflow. If you download or copy a generated image, it is saved only to your device or
  clipboard.
</p>
<p className="text-gray-text leading-relaxed">
  SpeechMeme uses browser storage to remember editor preferences and limited interface state. We
  also use analytics services to understand visits and product usage. These services may process
  device, browser, approximate location, referral, and interaction information according to their
  own policies.
</p>
<p className="text-gray-text leading-relaxed">
  We use Google AdSense to fund the free service. Google and its advertising partners may use
  cookies, local storage, or similar technologies to deliver, measure, and personalize ads where
  permitted. Visitors in regions where consent is required will be offered advertising and privacy
  choices through a consent message. You can revisit available privacy choices through that
  message and your browser settings.
</p>
<p className="text-gray-text leading-relaxed">
  External gallery or support links are governed by the policies of their respective services. For
  privacy-related questions, contact us at contact@speechmeme.org.
</p>
```

- [ ] **Step 2: Run lint and build**

Run:

```bash
npm run lint
npm run build
```

Expected: both commands exit 0.

- [ ] **Step 3: Commit the disclosure**

```bash
git add src/app/privacy/page.tsx
git commit -m "docs: disclose advertising data use"
```

### Task 5: Complete repository verification

**Files:**
- Verify all files changed in Tasks 1-4

- [ ] **Step 1: Run the complete automated test suite**

Run:

```bash
npm test
```

Expected: all Vitest suites pass.

- [ ] **Step 2: Run lint and the production build**

Run:

```bash
npm run lint
npm run build
```

Expected: both commands exit 0 and static output is generated in `out/`.

- [ ] **Step 3: Verify AdSense output invariants**

Run:

```bash
test "$(cat out/ads.txt)" = "google.com, pub-1795894285291235, DIRECT, f08c47fec0942fa0"
test "$(rg -o "pagead2.googlesyndication.com/pagead/js/adsbygoogle.js" out/index.html | wc -l | tr -d ' ')" = "1"
rg "ca-pub-1795894285291235" out/index.html
rg "frame-ancestors 'none'" out/_headers
git status --short
```

Expected: both `test` commands exit 0; the publisher client and security restriction are found; only intended local or ignored changes remain.

- [ ] **Step 4: Record the deployment handoff**

Provide the owner these exact dashboard actions:

1. Set `NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-1795894285291235` in the Cloudflare Pages production build environment and redeploy.
2. Confirm `https://speechmeme.org/ads.txt` returns the seller record.
3. In AdSense, add or verify `speechmeme.org`, then request review.
4. In Privacy & messaging, publish Google's European regulations consent message and enable its consent-mode integration.
5. In Auto ads, exclude `/editor/`, disable overlay formats initially, use conservative ad load, and review homepage placement before applying.
6. If Auto ads place units inside or immediately beside the homepage editor, exclude `/` and monetize content pages until manual slots are designed.

