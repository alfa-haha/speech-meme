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

function renderOgDefaultSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" fill="none">
  <defs>
    <pattern id="halftone" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="12" r="1.5" fill="rgba(255,255,255,0.06)" />
    </pattern>
    <radialGradient id="glowCyan" cx="15%" cy="85%" r="48%">
      <stop offset="0%" stop-color="#00E5FF" stop-opacity="0.16" />
      <stop offset="100%" stop-color="#00E5FF" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glowPink" cx="88%" cy="18%" r="44%">
      <stop offset="0%" stop-color="#FF3D8B" stop-opacity="0.14" />
      <stop offset="100%" stop-color="#FF3D8B" stop-opacity="0" />
    </radialGradient>
  </defs>

  <rect width="1200" height="630" fill="#0F1014" />
  <rect width="1200" height="630" fill="url(#halftone)" />
  <rect width="1200" height="630" fill="url(#glowCyan)" />
  <rect width="1200" height="630" fill="url(#glowPink)" />

  <!-- Outer Arcade Frame -->
  <rect x="28" y="28" width="1144" height="574" rx="28" fill="none" stroke="#282C3A" stroke-width="3" />
  <rect x="28" y="592" width="1144" height="10" rx="5" fill="#B8FF01" />

  <!-- Top-left Brand Lockup -->
  <g transform="translate(80, 82)">
    <g transform="scale(1.65) rotate(-4 24 22)">
      <path d="${BUBBLE_PATH}" transform="translate(2.5 2.5)" fill="#0B0C10" />
      <path d="${BUBBLE_PATH}" fill="#B8FF01" stroke="#0B0C10" stroke-width="2.6" stroke-linejoin="round" />
      <ellipse cx="18.2" cy="18.2" rx="4.3" ry="5.1" fill="#FFFFFF" stroke="#0B0C10" stroke-width="2" />
      <ellipse cx="28.6" cy="18.2" rx="4.3" ry="5.1" fill="#FFFFFF" stroke="#0B0C10" stroke-width="2" />
      <circle cx="20.0" cy="17.5" r="2.1" fill="#0B0C10" />
      <circle cx="19.2" cy="16.6" r="0.65" fill="#FFFFFF" />
      <circle cx="30.4" cy="17.5" r="2.1" fill="#0B0C10" />
      <circle cx="29.6" cy="16.6" r="0.65" fill="#FFFFFF" />
    </g>
    <text x="98" y="50" fill="#F7F7FA" font-family="Helvetica Neue, Arial, sans-serif" font-size="40" font-weight="800" letter-spacing="-0.8">Speech</text>
    <g transform="translate(248, 12) rotate(-2)">
      <rect x="4" y="4" width="136" height="50" rx="10" fill="#0B0C10" />
      <rect x="0" y="0" width="136" height="50" rx="10" fill="#B8FF01" stroke="#0B0C10" stroke-width="3" />
      <text x="68" y="35" text-anchor="middle" fill="#0B0C10" font-family="Helvetica Neue, Arial, sans-serif" font-size="30" font-weight="800" letter-spacing="-0.5">Meme</text>
    </g>
  </g>

  <!-- Main Headline & Copy -->
  <text x="80" y="268" fill="#F7F7FA" font-family="Helvetica Neue, Arial, sans-serif" font-size="68" font-weight="800" letter-spacing="-2">Speech Bubble</text>
  <text x="80" y="348" fill="#B8FF01" font-family="Helvetica Neue, Arial, sans-serif" font-size="68" font-weight="800" letter-spacing="-2">Meme Generator</text>
  <text x="80" y="414" fill="#A3A8BA" font-family="Helvetica Neue, Arial, sans-serif" font-size="25" font-weight="600">Discord GIF Cutouts &#xB7; Editable Text &#xB7; 84+ Transparent PNGs</text>

  <!-- Bottom Free Badge -->
  <g transform="translate(80, 472)">
    <rect x="5" y="5" width="446" height="56" rx="14" fill="#0B0C10" />
    <rect x="0" y="0" width="446" height="56" rx="14" fill="#B8FF01" stroke="#0B0C10" stroke-width="3" />
    <text x="223" y="37" text-anchor="middle" fill="#0B0C10" font-family="Helvetica Neue, Arial, sans-serif" font-size="20" font-weight="800" letter-spacing="0.8">FREE &#xB7; NO SIGNUP &#xB7; NO WATERMARK</text>
  </g>

  <!-- Domain -->
  <text x="1116" y="510" text-anchor="end" fill="#757B90" font-family="Menlo, Monaco, monospace" font-size="22" font-weight="700">speechmeme.org</text>

  <!-- Right Side Graphic Sticker Cluster -->
  <g transform="translate(822, 128)">
    <!-- Background dark stage card -->
    <rect x="8" y="8" width="292" height="292" rx="28" fill="#0B0C10" />
    <rect x="0" y="0" width="292" height="292" rx="28" fill="#181A22" stroke="#2E3345" stroke-width="3" />

    <!-- Thought bubble sticker -->
    <g transform="translate(150, 26) rotate(4)">
      <path d="M 32 16 C 32 6 48 2 58 10 C 68 0 92 4 94 18 C 110 18 118 32 110 44 C 118 56 108 72 90 70 C 82 82 58 82 50 70 C 32 76 18 64 24 50 C 12 42 18 22 32 16 Z" transform="translate(3 3)" fill="#0B0C10" />
      <path d="M 32 16 C 32 6 48 2 58 10 C 68 0 92 4 94 18 C 110 18 118 32 110 44 C 118 56 108 72 90 70 C 82 82 58 82 50 70 C 32 76 18 64 24 50 C 12 42 18 22 32 16 Z" fill="#FFFFFF" stroke="#0B0C10" stroke-width="4" stroke-linejoin="round" />
      <circle cx="38" cy="88" r="6" fill="#FFFFFF" stroke="#0B0C10" stroke-width="3.5" />
      <circle cx="25" cy="100" r="4" fill="#FFFFFF" stroke="#0B0C10" stroke-width="3" />
      <text x="66" y="48" text-anchor="middle" fill="#0B0C10" font-family="Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="800">WAIT...</text>
    </g>

    <!-- Discord Cutout Badge -->
    <g transform="translate(24, 178) rotate(-3)">
      <rect x="4" y="4" width="164" height="62" rx="16" fill="#0B0C10" />
      <rect x="0" y="0" width="164" height="62" rx="16" fill="#5865F2" stroke="#0B0C10" stroke-width="3.5" />
      <text x="82" y="40" text-anchor="middle" fill="#FFFFFF" font-family="Helvetica Neue, Arial, sans-serif" font-size="24" font-weight="800">GIF CUT!</text>
    </g>

    <!-- Classic Speech Bubble Sticker -->
    <g transform="translate(22, 54) rotate(-5)">
      <path d="M 16 0 L 112 0 Q 128 0 128 16 L 128 48 Q 128 64 112 64 L 54 64 L 30 88 L 36 64 L 16 64 Q 0 64 0 48 L 0 16 Q 0 0 16 0 Z" transform="translate(4 4)" fill="#0B0C10" />
      <path d="M 16 0 L 112 0 Q 128 0 128 16 L 128 48 Q 128 64 112 64 L 54 64 L 30 88 L 36 64 L 16 64 Q 0 64 0 48 L 0 16 Q 0 0 16 0 Z" fill="#FFFFFF" stroke="#0B0C10" stroke-width="4" stroke-linejoin="round" />
      <text x="64" y="41" text-anchor="middle" fill="#0B0C10" font-family="Helvetica Neue, Arial, sans-serif" font-size="25" font-weight="800">NO WAY!</text>
    </g>

    <!-- Cyan drag dot accent -->
    <circle cx="242" cy="240" r="10" fill="#00E5FF" stroke="#0B0C10" stroke-width="3.5" />
    <line x1="188" y1="208" x2="232" y2="234" stroke="#00E5FF" stroke-width="3.5" stroke-dasharray="6 5" />
  </g>
</svg>`
}

function svgToOgPng(svgString, width, height) {
  const resvg = new Resvg(svgString, {
    fitTo: { mode: 'width', value: width },
    font: { loadSystemFonts: true, defaultFontFamily: 'Arial' },
    background: '#0F1014',
  })
  const rendered = resvg.render()
  if (rendered.width !== width || rendered.height !== height) {
    throw new Error(`Expected ${width}x${height} OG PNG, got ${rendered.width}x${rendered.height}`)
  }
  return rendered.asPng()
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
  const ogDefaultPng = svgToOgPng(renderOgDefaultSvg(), 1200, 630)

  fs.writeFileSync(path.join(BRAND_DIR, 'favicon.svg'), faviconSvg + '\n')
  fs.writeFileSync(path.join(BRAND_DIR, 'favicon-16x16.png'), png16)
  fs.writeFileSync(path.join(BRAND_DIR, 'favicon-32x32.png'), png32)
  fs.writeFileSync(path.join(BRAND_DIR, 'favicon-48x48.png'), png48)
  fs.writeFileSync(path.join(BRAND_DIR, 'favicon.ico'), icoBuffer)
  fs.writeFileSync(path.join(BRAND_DIR, 'logo.png'), logoPng)
  fs.writeFileSync(path.join(BRAND_DIR, 'android-chrome-192x192.png'), android192)
  fs.writeFileSync(path.join(BRAND_DIR, 'android-chrome-512x512.png'), android512)
  fs.writeFileSync(path.join(BRAND_DIR, 'apple-touch-icon.png'), apple180)
  fs.writeFileSync(path.join(BRAND_DIR, 'og-default.png'), ogDefaultPng)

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
