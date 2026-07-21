import fs from 'node:fs'

const read = (path) => fs.readFileSync(path, 'utf8')
const adsTag = 'pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'

for (const path of ['out/index.html', 'out/about/index.html', 'out/terms/index.html']) {
  if (!read(path).includes(adsTag)) throw new Error(`Missing AdSense tag: ${path}`)
}

for (const path of ['out/privacy/index.html', 'out/editor/index.html']) {
  if (read(path).includes(adsTag)) throw new Error(`Unexpected AdSense tag: ${path}`)
}
