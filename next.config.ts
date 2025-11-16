import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configure for static export for Cloudflare Pages
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Disable strict mode for better compatibility
  reactStrictMode: false,
};

export default nextConfig;
