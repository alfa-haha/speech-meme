import fs from 'node:fs'

const read = (path) => fs.readFileSync(path, 'utf8')
const adsTag = 'pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'
const trackingTags = ['googletagmanager.com/gtag/js', 'clarity.ms/tag/']

for (const path of ['out/index.html', 'out/about/index.html', 'out/terms/index.html']) {
  if (!read(path).includes(adsTag)) throw new Error(`Missing AdSense tag: ${path}`)
}

for (const path of ['out/privacy/index.html', 'out/editor/index.html']) {
  const html = read(path)
  if (html.includes(adsTag)) throw new Error(`Unexpected AdSense tag: ${path}`)
  for (const trackingTag of trackingTags) {
    if (html.includes(trackingTag)) throw new Error(`Unexpected tracking tag in ${path}: ${trackingTag}`)
  }
}
