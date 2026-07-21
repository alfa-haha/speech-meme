interface GoogleAdSenseProps {
  client: string
}

export default function GoogleAdSense({ client }: GoogleAdSenseProps) {
  if (!client) return null

  return (
    <script
      id="google-adsense"
      async
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
    />
  )
}
