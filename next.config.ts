import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configure for static export for Cloudflare Pages
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Ensure the build outputs to 'out' directory for Cloudflare Pages
  distDir: 'out',
  // Disable strict mode for better compatibility
  reactStrictMode: false,
};

export default nextConfig;
