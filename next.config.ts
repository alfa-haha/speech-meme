import type { NextConfig } from 'next'
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants'

const baseConfig: NextConfig = {
  // Static export for Cloudflare Pages
  output: 'export',
  trailingSlash: true,
  // Security + perf headers (where applicable)
  poweredByHeader: false,
  compress: true,
  images: {
    // Export mode disables the Image Optimization API; keep unoptimized
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
  },
  // Disable strict mode for broader compatibility
  reactStrictMode: false,
}

export default function nextConfig(phase: string): NextConfig {
  return {
    ...baseConfig,
    // Keep dev artifacts separate from production builds so `next build` cannot corrupt a live `next dev` server
    ...(phase === PHASE_DEVELOPMENT_SERVER ? { distDir: '.next-dev' } : {}),
  }
}
