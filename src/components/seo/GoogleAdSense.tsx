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
