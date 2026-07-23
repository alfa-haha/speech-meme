interface GoogleConsentMessageProps {
  publisherId: string
}

export default function GoogleConsentMessage({
  publisherId,
}: GoogleConsentMessageProps) {
  if (!publisherId) return null

  const messageEndpoint = JSON.stringify(
    `https://fundingchoicesmessages.google.com/i/${publisherId}`,
  )
  const bootstrap = `(function () {
  if (document.getElementById('google-consent-message')) return;

  var endpoint = new URL(${messageEndpoint});
  var pageParameters = new URLSearchParams(window.location.search);
  var messageType = pageParameters.get('fctype');
  var supportedMessageTypes = ['ab', 'ccpa', 'gdpr', 'monetization', 'usfl', 'usnat'];

  if (pageParameters.get('fc') === 'alwaysshow') {
    endpoint.searchParams.set('fc', 'alwaysshow');
  }
  if (supportedMessageTypes.indexOf(messageType) !== -1) {
    endpoint.searchParams.set('fctype', messageType);
  }
  endpoint.searchParams.set('ers', '2');

  var script = document.createElement('script');
  script.id = 'google-consent-message';
  script.async = true;
  script.src = endpoint.toString();
  document.head.appendChild(script);
})();`

  return (
    <script
      id="google-consent-bootstrap"
      dangerouslySetInnerHTML={{ __html: bootstrap }}
    />
  )
}
