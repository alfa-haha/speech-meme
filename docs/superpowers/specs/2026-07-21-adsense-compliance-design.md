# AdSense Compliance Design

## Goal

Prepare SpeechMeme for AdSense review with the smallest maintainable compliance surface: one complete privacy policy, Google AdSense's native CMP, copyright and complaint terms inside the existing Terms page, and an internal asset provenance ledger.

## Scope

The implementation will:

1. Rewrite `/privacy/` into six clearly labeled sections covering local image/text processing, local storage, analytics, advertising, user choices, and contact/policy updates.
2. Expand `/terms/` with user-content responsibilities, SpeechMeme asset rules, and a copyright complaint process.
3. Add a Footer `Privacy Choices` control that invokes the published Google CMP preference-management interface. It will not imitate a consent dialog.
4. Make the standard AdSense tag server-rendered in the top-level document head on ad-eligible routes so the published Google CMP can initialize before application hydration.
5. Exclude `/privacy/` and `/editor/` from the AdSense tag. The privacy policy must remain readable without loading scripts that require consent, and the blank canvas, upload, editing, and export workflow must not load ads.
6. Create a repository-owned provenance ledger for every built-in example and reusable visual asset.
7. Remove or replace any built-in example whose commercial-use rights cannot be documented.

The implementation will not add a third-party CMP, build a custom cookie banner, add separate cookie or DMCA pages, create manual ad units, or change AdSense account settings.

## Architecture

### Route boundaries

The application will use Next.js route groups to preserve all public URLs while separating ad-eligible content pages from routes that must not load AdSense:

- Ad-eligible group: home, About, Examples, Terms, landing/SEO pages, and other informational pages.
- No-ad group: Privacy and Editor.

Both groups will retain the existing shared page shell. The AdSense component will be mounted only by the ad-eligible layout. Moving routes between route groups must not alter canonical URLs, sitemap paths, links, metadata, or redirects.

### AdSense and CMP loading

The AdSense component will render the publisher's standard asynchronous script as actual server HTML in the top-level `<head>`, rather than relying on `afterInteractive` client injection. The existing `google-adsense-account` metadata remains present where appropriate.

Google's published European regulations message is loaded through that standard AdSense tag. No separate or fabricated CMP UI will be introduced. The current CSP and referrer policy will be retained and adjusted only if verification shows a required Google origin is missing.

### Privacy Choices

The Footer control will call Google's supported Funding Choices revocation/preferences command when the Google CMP API is ready. It will fail safely when CMP is unavailable: the control stays accessible, does not throw, and directs the user to the Privacy Policy for alternative choices. Tests will cover both API-ready and API-unavailable states.

## Page Content

### Privacy Policy

The page will contain exactly these six substantive sections:

1. What we process locally
2. Local storage
3. Analytics
4. Advertising
5. Your choices
6. Contact and updates

It will state unambiguously that uploaded images and speech-bubble text stay in the browser while Google Analytics, Microsoft Clarity, and—when enabled—Google AdSense may process device, browser, usage, cookie, IP-address, and similar identifier data. It will link to Google Ads Settings and provide an effective date and privacy contact address.

### Terms of Service

The existing service disclaimer remains, supplemented by:

- A user-content section requiring sufficient rights to uploaded images, text, exports, and distribution.
- A built-in-assets section limiting SpeechMeme assets to original, commercially permitted, or licensed material and disclaiming third-party character, entertainment, game, and brand rights.
- A copyright-complaint section requesting the relevant URL, work description, complainant contact details, and prompt review through the site's contact email.

The site will use one consistent public contact address across Footer, Privacy, and Terms.

## Asset Provenance

The repository will contain a human-readable ledger with one row per current built-in example and shared visual asset family. Each row records:

- Asset name and repository path
- Source or creator
- License/permission type
- Commercial-use status
- Evidence link or file
- Creation or acquisition date
- Review status

An asset cannot be marked approved without actual evidence. Existing example images with no evidence in the repository will be removed from the public example catalogue or replaced with newly created neutral imagery. The ledger will explicitly distinguish source backgrounds from derivative previews so a generated preview cannot be treated as independent proof of rights.

## Failure Handling

- Missing `NEXT_PUBLIC_ADSENSE_CLIENT`: omit both metadata and script without breaking the site.
- CMP API unavailable or blocked: do not throw or display a fake consent dialog; give the user a working Privacy Policy path.
- Unknown asset rights: default to exclusion, never infer commercial permission from popularity, a platform name, or meme usage.
- Route reorganization: build-time route output and canonical metadata checks must catch accidental URL changes.

## Testing and Acceptance

Automated checks will verify:

- Privacy contains the required disclosures and six modules.
- Terms contains all three copyright areas and complaint instructions.
- Footer exposes `Privacy Choices` and uses the Google CMP interface without a custom modal.
- AdSense script is present as a real head script on an eligible static page.
- AdSense script is absent from generated `/privacy/` and `/editor/` HTML.
- Existing unit tests, lint, and production build pass.
- Public route paths and sitemap entries remain unchanged after route grouping.
- Every published example has an approved provenance-ledger entry.

Manual production acceptance will use `?fc=alwaysshow&fctype=gdpr` to verify the published message and confirm Consent, Do not consent, Manage options, and later preference revocation. EEA/UK/Swiss behavior remains controlled by the published Google CMP configuration.

## Owner-Completed Dependencies

The owner has published the `SpeechMeme European Consent` message for `speechmeme.org` with the site's privacy URL. After deployment, the owner will verify the live message and keep `/editor/` excluded from any AdSense Auto ads configuration as an additional dashboard safeguard.
