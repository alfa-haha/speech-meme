interface GoogleConsentMessageProps {
  publisherId: string
}

export default function GoogleConsentMessage({
  publisherId,
}: GoogleConsentMessageProps) {
  if (!publisherId) return null

  return (
    <script
      id="google-consent-message"
      async
      src={`https://fundingchoicesmessages.google.com/i/${publisherId}`}
    />
  )
}
