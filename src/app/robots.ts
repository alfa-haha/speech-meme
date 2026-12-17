import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

// Extend robots rules to reduce crawl noise from Cloudflare email protection
// and search-parameter pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Block admin area and noisy utility endpoints
        disallow: [
          '/admin/',
          '/cdn-cgi/', // Cloudflare email protection and utilities
          '/*?*q=', // Any URL variant that contains a `q` query param
        ],
      },
    ],
    // NOTE: Keep existing sitemap setting; domain can be updated separately
    sitemap: [
      'https://speechmeme.org/sitemap.xml',
      'https://speechmeme.org/image-sitemap.xml',
    ],
  }
}
