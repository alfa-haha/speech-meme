This folder is for site branding assets such as logos and favicons.

Suggested files to place here:
- logo.svg (primary logo)
- logo-dark.svg (optional dark theme logo)
- favicon.ico (multi-size favicon)
- favicon-16x16.png
- favicon-32x32.png
- apple-touch-icon.png (180x180)
- android-chrome-192x192.png
- android-chrome-512x512.png
- safari-pinned-tab.svg
- site.webmanifest

How to reference in the app:
- Public URL path prefix is `/brand/`. Example: `<link rel="icon" href="/brand/favicon.ico" />`.
- If you want to configure Next.js metadata (src/app/layout.tsx), you can add:

  ```ts
  // inside export const metadata
  icons: {
    icon: '/brand/favicon.ico',
    apple: '/brand/apple-touch-icon.png',
    shortcut: '/brand/favicon-32x32.png',
  },
  ```

Notes:
- Files under `public/` are served statically at the root of your site.
- Keep filenames lowercase and without spaces for simpler references.
