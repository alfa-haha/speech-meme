# Google AdSense Integration Design

**Date:** 2026-07-18  
**Site:** https://speechmeme.org  
**Publisher ID:** `pub-1795894285291235`

## Objective

Connect SpeechMeme to Google AdSense as its primary monetization channel while protecting the image editor experience and preserving the site's current static Cloudflare Pages deployment.

## Selected Approach

Use a hybrid rollout:

1. Add the site-wide AdSense loader required for site verification and Auto ads.
2. Publish a valid root-level `ads.txt` for the SpeechMeme publisher account.
3. Keep the editor free of manually inserted ad units in this first release.
4. Configure Auto ads and page exclusions in the AdSense dashboard after deployment, with `/editor/` excluded.
5. Add manually positioned ad units later only after approval and traffic data justify them.

This approach enables Google verification without coupling the initial integration to ad-unit slot IDs or placing ads beside upload, editing, copy, or download controls.

## Code Changes

### AdSense configuration

- Add `NEXT_PUBLIC_ADSENSE_CLIENT` as the single application configuration value.
- Store its value in deployment configuration as `ca-pub-1795894285291235`.
- Render the AdSense loader once in the root layout when the value is present:

  ```html
  <script async
    src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1795894285291235"
    crossorigin="anonymous"></script>
  ```

- Do not render duplicate AdSense loaders in individual routes or components.
- Add the AdSense account metadata value to the root document where supported.

### ads.txt

Create `public/ads.txt` with exactly this authorized seller record:

```text
google.com, pub-1795894285291235, DIRECT, f08c47fec0942fa0
```

The static export must expose it at `https://speechmeme.org/ads.txt`.

### Content Security Policy

Extend the current CSP only with the Google advertising origins required for AdSense scripts, frames, images, and network requests. Preserve existing restrictions such as `frame-ancestors 'none'`, `base-uri 'self'`, and `form-action 'self'`.

The final policy must permit the AdSense loader and advertising delivery without broadly changing directives to unrestricted wildcards.

### Privacy disclosure

Update the privacy policy to distinguish:

- local browser image and caption processing;
- local editor settings storage;
- first-party analytics currently used by the site;
- third-party advertising technologies, cookies, local storage, and device/usage data used by Google where applicable;
- user consent and ad-personalization controls available through the site's consent message.

Do not claim that the entire website performs no external data collection. Continue to state that uploaded images and caption content are not sent to SpeechMeme servers during editing.

## Consent Management

Use Google's AdSense Privacy & messaging consent solution rather than building a custom consent dialog in this release. The owner will configure a European regulations message in the AdSense dashboard for visitors in the EEA, UK, and Switzerland and enable the relevant consent-mode integration.

Account, legal, tax, and consent-dashboard settings remain owner-operated and cannot be completed through repository code alone.

## Ad Placement Rules

Initial code will not include manual ad slots.

After deployment, configure AdSense Auto ads with these constraints:

- exclude `/editor/`;
- avoid overlay formats initially;
- do not position ads adjacent to upload, copy, download, export, or donation controls;
- start with conservative ad load;
- review the Auto ads preview before applying it to the site.

The homepage may remain eligible for Auto ads outside the editor section. If Auto ads cannot reliably avoid the embedded editor, exclude the homepage too and monetize only content and examples pages until manual placements are designed.

## Failure and Disabled States

- If `NEXT_PUBLIC_ADSENSE_CLIENT` is absent, the site builds and runs without loading AdSense.
- Ad blockers or failed advertising requests must not affect navigation, editing, or exports.
- No application behavior depends on `adsbygoogle` being available.
- Development and test environments may omit the AdSense environment variable to avoid test impressions.

## Verification

Implementation is complete only when all of the following pass:

1. Lint and automated tests pass.
2. The production static build succeeds.
3. Generated HTML contains one AdSense loader with `ca-pub-1795894285291235` when configured.
4. `out/ads.txt` exists and contains the approved seller record exactly once.
5. The deployed CSP permits required AdSense resources while retaining existing security restrictions.
6. Editor behavior remains independent of ad loading.
7. The privacy page accurately discloses analytics and advertising behavior.

## Owner-Completed AdSense Steps

After the code is deployed, the site owner will:

1. Add or confirm `speechmeme.org` in AdSense Sites.
2. Verify the deployed AdSense code and `https://speechmeme.org/ads.txt`.
3. Configure the Google consent message in Privacy & messaging.
4. Configure Auto ads, exclusions, formats, and conservative ad load.
5. Submit the site for review.
6. Complete identity, address, tax, and payment verification when requested.

## Out of Scope

- Creating or controlling the owner's Google AdSense account.
- Identity, tax, address, or payment verification.
- Manual ad-unit components or ad slot IDs.
- Revenue reporting dashboards.
- Ko-fi funnel instrumentation or changes.
- A custom consent management platform.
