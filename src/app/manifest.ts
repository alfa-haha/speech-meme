import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'SpeechMeme',
    short_name: 'SpeechMeme',
    description:
      'Free speech bubble meme generator. Add bubbles and text to images. No signup.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0b0f',
    theme_color: '#0b0b0f',
    icons: [
      {
        src: '/brand/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/brand/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/brand/favicon-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/brand/favicon-16x16.png',
        sizes: '16x16',
        type: 'image/png',
      },
      {
        src: '/brand/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
export const dynamic = 'force-static'
