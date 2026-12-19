import fs from 'node:fs'
import path from 'node:path'
import { Resvg } from '@resvg/resvg-js'

const BRAND_DIR = path.resolve('public/brand')

const BUBBLE_PATH =
  'M 15 4 L 31 4 Q 42 4 42 15 L 42 21 Q 42 32 31 32 L 21 32 Q 16 36.5 9.5 39.2 Q 11.8 35.2 12.2 31.2 Q 4 29.8 4 21 L 4 15 Q 4 4 15 4 Z'

function renderFaviconSvg({ compact = false } = {}) {
  const strokeWidth = compact ? 3.2 : 2.6
  const eyeStroke = compact ? 2.2 : 2.0
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48" fill="none">
  <g transform="translate(0, 2.5) rotate(-4 24 22)">
    <path d="${BUBBLE_PATH}" transform="translate(2.4 2.4)" fill="#0B0C10" />
    <path d="${BUBBLE_PATH}" fill="#B8FF01" stroke="#0B0C10" stroke-width="${strokeWidth}" stroke-linejoin="round" />
    <ellipse cx="18.2" cy="18.2" rx="4.5" ry="5.3" fill="#FFFFFF" stroke="#0B0C10" stroke-width="${eyeStroke}" />
    <ellipse cx="28.6" cy="18.2" rx="4.5" ry="5.3" fill="#FFFFFF" stroke="#0B0C10" stroke-width="${eyeStroke}" />
    <circle cx="20.0" cy="17.5" r="2.2" fill="#0B0C10" />
    ${compact ? '' : '<circle cx="19.2" cy="16.6" r="0.7" fill="#FFFFFF" />'}
    <circle cx="30.4" cy="17.5" r="2.2" fill="#0B0C10" />
    ${compact ? '' : '<circle cx="29.6" cy="16.6" r="0.7" fill="#FFFFFF" />'}
  </g>
</svg>`
}

function renderBadgeIconSvg({ maskable = false } = {}) {
  const bgRx = maskable ? 0 : 108
  const scale = maskable ? 7.6 : 8.6
  const offsetX = maskable ? 72 : 44
  const offsetY = maskable ? 86 : 64

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" fill="none">
  <rect x="0" y="0" width="512" height="512" rx="${bgRx}" fill="#0F1014" />
  <g transform="translate(${offsetX}, ${offsetY}) scale(${scale})">
    <g transform="rotate(-4 24 22)">
      <path d="${BUBBLE_PATH}" transform="translate(2.6 2.6)" fill="#0B0C10" />
      <path d="${BUBBLE_PATH}" fill="#B8FF01" stroke="#0B0C10" stroke-width="2.6" stroke-linejoin="round" />
      <ellipse cx="18.2" cy="18.2" rx="4.3" ry="5.1" fill="#FFFFFF" stroke="#0B0C10" stroke-width="2" />
      <ellipse cx="28.6" cy="18.2" rx="4.3" ry="5.1" fill="#FFFFFF" stroke="#0B0C10" stroke-width="2" />
      <circle cx="20.0" cy="17.5" r="2.1" fill="#0B0C10" />
      <circle cx="19.2" cy="16.6" r="0.65" fill="#FFFFFF" />
      <circle cx="30.4" cy="17.5" r="2.1" fill="#0B0C10" />
      <circle cx="29.6" cy="16.6" r="0.65" fill="#FFFFFF" />
    </g>
  </g>
</svg>`
}

function svgToPng(svgString, size) {
  const resvg = new Resvg(svgString, {
    fitTo: { mode: 'width', value: size },
    background: 'rgba(0, 0, 0, 0)',
  })
  const rendered = resvg.render()
  if (rendered.width !== size || rendered.height !== size) {
    throw new Error(`Expected square ${size}x${size} PNG, got ${rendered.width}x${rendered.height}`)
  }
  return rendered.asPng()
}

function packIco(images) {
  const headerSize = 6
  const dirEntrySize = 16
  let offset = headerSize + dirEntrySize * images.length

  const header = Buffer.alloc(headerSize)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // ICO type
  header.writeUInt16LE(images.length, 4)

  const entries = []
  for (const img of images) {
    const entry = Buffer.alloc(dirEntrySize)
    entry.writeUInt8(img.size >= 256 ? 0 : img.size, 0)
    entry.writeUInt8(img.size >= 256 ? 0 : img.size, 1)
    entry.writeUInt8(0, 2) // color palette
    entry.writeUInt8(0, 3) // reserved
    entry.writeUInt16LE(1, 4) // color planes
    entry.writeUInt16LE(32, 6) // bits per pixel
    entry.writeUInt32LE(img.buffer.length, 8)
    entry.writeUInt32LE(offset, 12)
    entries.push(entry)
    offset += img.buffer.length
  }

  return Buffer.concat([header, ...entries, ...images.map((i) => i.buffer)])
}

function main() {
  fs.mkdirSync(BRAND_DIR, { recursive: true })

  const faviconSvg = renderFaviconSvg({ compact: false })
  const compactFaviconSvg = renderFaviconSvg({ compact: true })
  const png16 = svgToPng(compactFaviconSvg, 16)
  const png32 = svgToPng(faviconSvg, 32)
  const png48 = svgToPng(faviconSvg, 48)
  const icoBuffer = packIco([
    { size: 16, buffer: png16 },
    { size: 32, buffer: png32 },
    { size: 48, buffer: png48 },
  ])

  const badgeSvg = renderBadgeIconSvg({ maskable: false })
  const maskableSvg = renderBadgeIconSvg({ maskable: true })

  const logoPng = svgToPng(badgeSvg, 512)
  const android192 = svgToPng(badgeSvg, 192)
  const android512 = svgToPng(badgeSvg, 512)
  const apple180 = svgToPng(maskableSvg, 180)

  fs.writeFileSync(path.join(BRAND_DIR, 'favicon.svg'), faviconSvg + '\n')
  fs.writeFileSync(path.join(BRAND_DIR, 'favicon-16x16.png'), png16)
  fs.writeFileSync(path.join(BRAND_DIR, 'favicon-32x32.png'), png32)
  fs.writeFileSync(path.join(BRAND_DIR, 'favicon-48x48.png'), png48)
  fs.writeFileSync(path.join(BRAND_DIR, 'favicon.ico'), icoBuffer)
  fs.writeFileSync(path.join(BRAND_DIR, 'logo.png'), logoPng)
  fs.writeFileSync(path.join(BRAND_DIR, 'android-chrome-192x192.png'), android192)
  fs.writeFileSync(path.join(BRAND_DIR, 'android-chrome-512x512.png'), android512)
  fs.writeFileSync(path.join(BRAND_DIR, 'apple-touch-icon.png'), apple180)

  const webmanifest = {
    name: 'SpeechMeme',
    short_name: 'SpeechMeme',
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
    ],
    theme_color: '#B8FF01',
    background_color: '#0F1014',
    display: 'standalone',
  }
  fs.writeFileSync(
    path.join(BRAND_DIR, 'site.webmanifest'),
    JSON.stringify(webmanifest) + '\n',
  )

  console.log('Generated square brand icons, favicon.svg, and site.webmanifest in public/brand/')
}

main()
