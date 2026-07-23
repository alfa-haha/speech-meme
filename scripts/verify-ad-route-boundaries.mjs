import fs from 'node:fs'

const read = (path) => fs.readFileSync(path, 'utf8')
const adsTag = 'pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'
const consentTag = 'fundingchoicesmessages.google.com/i/ca-pub-1795894285291235'
const trackingTags = ['googletagmanager.com/gtag/js', 'clarity.ms/tag/']
const securityHeaders = read('out/_headers')

if (!/frame-src[^;]*'self'/.test(securityHeaders)) {
  throw new Error("CSP frame-src must allow 'self' for Google CMP locator frames")
}

const allRoutes = [
  'out/index.html',
  'out/about/index.html',
  'out/terms/index.html',
  'out/privacy/index.html',
  'out/editor/index.html',
]

for (const path of allRoutes) {
  if (!read(path).includes(consentTag)) throw new Error(`Missing Google CMP tag: ${path}`)
}

for (const path of allRoutes.slice(0, 3)) {
  if (!read(path).includes(adsTag)) throw new Error(`Missing AdSense tag: ${path}`)
}

for (const path of allRoutes.slice(3)) {
  const html = read(path)
  if (html.includes(adsTag)) throw new Error(`Unexpected AdSense tag: ${path}`)
  for (const trackingTag of trackingTags) {
    if (html.includes(trackingTag)) throw new Error(`Unexpected tracking tag in ${path}: ${trackingTag}`)
  }
}
