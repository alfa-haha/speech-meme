import fs from 'node:fs'

const read = (path) => fs.readFileSync(path, 'utf8')

function resolveAdsEnabled() {
  if (process.env.NEXT_PUBLIC_ADSENSE_ENABLED !== undefined) {
    return process.env.NEXT_PUBLIC_ADSENSE_ENABLED === 'true'
  }
  if (fs.existsSync('.env.production')) {
    const envProd = read('.env.production')
    const match = envProd.match(/^NEXT_PUBLIC_ADSENSE_ENABLED=(.*)$/m)
    if (match) {
      return match[1].trim() === 'true'
    }
  }
  return false
}

const adsEnabled = resolveAdsEnabled()
const adsTag = 'pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'
const adsMeta = 'google-adsense-account'
const consentTag = 'fundingchoicesmessages.google.com/'
const trackingTags = ['googletagmanager.com/gtag/js', 'clarity.ms/tag/']
const securityHeaders = read('out/_headers')

if (!/frame-src[^;]*'self'/.test(securityHeaders)) {
  throw new Error("CSP frame-src must allow 'self' for Google CMP locator frames")
}

const adEligibleRoutes = [
  'out/index.html',
  'out/about/index.html',
  'out/changelog/index.html',
  'out/terms/index.html',
  'out/discord-speech-bubble-maker/index.html',
  'out/add-speech-bubble-to-image/index.html',
  'out/transparent-speech-bubble-png/index.html',
  'out/no-watermark-speech-bubble/index.html',
  'out/speech-bubble-generator/index.html',
  'out/thought-bubble-generator/index.html',
  'out/manga-speech-bubble-generator/index.html',
  'out/text-bubble-generator/index.html',
  'out/speech-bubble-gif-maker/index.html',
  'out/comic-speech-bubble-maker/index.html',
  'out/chat-bubble-generator/index.html',
  'out/pixel-speech-bubble-generator/index.html',
  'out/bottom-speech-bubble-maker/index.html',
  'out/speech-bubble-png/index.html',
  'out/thought-bubble-png/index.html',
  'out/text-bubble-png/index.html',
  'out/manga-speech-bubble-png/index.html',
  'out/bubbles/blank-classic-speech-bubble-png/index.html',
  'out/templates/index.html',
  'out/templates/surprised-cat-speech-bubble/index.html',
]

const noAdRoutes = ['out/privacy/index.html']
if (fs.existsSync('out/editor/index.html')) {
  noAdRoutes.push('out/editor/index.html')
}

const allRoutes = [...adEligibleRoutes, ...noAdRoutes]

for (const path of noAdRoutes) {
  const html = read(path)
  if (html.includes(adsTag)) throw new Error(`Unexpected AdSense tag: ${path}`)
  if (html.includes(adsMeta)) throw new Error(`Unexpected AdSense meta: ${path}`)
  for (const trackingTag of trackingTags) {
    if (html.includes(trackingTag)) throw new Error(`Unexpected tracking tag in ${path}: ${trackingTag}`)
  }
}

if (!adsEnabled) {
  for (const path of allRoutes) {
    const html = read(path)
    if (html.includes(adsTag)) throw new Error(`AdSense disabled, unexpected AdSense tag: ${path}`)
    if (html.includes(adsMeta)) throw new Error(`AdSense disabled, unexpected AdSense meta: ${path}`)
    if (html.includes(consentTag)) throw new Error(`AdSense disabled, unexpected Google CMP tag: ${path}`)
  }
  console.log(`Verified ${allRoutes.length} routes with AdSense/CMP disabled.`)
} else {
  for (const path of allRoutes) {
    if (!read(path).includes(consentTag)) throw new Error(`Missing Google CMP tag: ${path}`)
  }
  for (const path of adEligibleRoutes) {
    if (!read(path).includes(adsTag)) throw new Error(`Missing AdSense tag: ${path}`)
  }
  console.log(`Verified ${allRoutes.length} routes with AdSense/CMP enabled.`)
}
