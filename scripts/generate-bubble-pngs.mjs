import fs from 'node:fs'
import path from 'node:path'
import { Resvg } from '@resvg/resvg-js'

const CATALOG_OUT = 'src/lib/bubbles/generatedCatalog.json'
const PUBLIC_BUBBLES_DIR = 'public/assets/bubbles'
const IMAGE_SITEMAP_OUT = 'public/image-sitemap.xml'
const SITE_URL = 'https://speechmeme.org'

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value))
}

function fmt(n) {
  return Number.isFinite(n) ? n.toFixed(2) : '0'
}

function resolveTailEdge(cx, cy, bw, bh, tx, ty) {
  const dx = (tx - cx) / Math.max(1, bw / 2)
  const dy = (ty - cy) / Math.max(1, bh / 2)
  const isOutside = Math.abs(dx) > 1.02 || Math.abs(dy) > 1.02
  if (Math.abs(dy) >= Math.abs(dx)) {
    return { side: dy >= 0 ? 'bottom' : 'top', isOutside }
  }
  return { side: dx >= 0 ? 'right' : 'left', isOutside }
}

function buildRoundedRectWithTailPath(x, y, w, h, r, tx, ty, showTail, curvedTail = false) {
  const radius = clamp(r, 0, Math.min(w, h) / 2 - 2)
  const cx = x + w / 2
  const cy = y + h / 2
  const { side, isOutside } = resolveTailEdge(cx, cy, w, h, tx, ty)
  const activeTail = showTail && isOutside
  const tailHalfSpan = clamp(Math.min(w, h) * 0.14, 14, 34)
  const commands = [`M ${fmt(x + radius)} ${fmt(y)}`]

  if (activeTail && side === 'top') {
    const anchor = clamp(tx, x + radius + tailHalfSpan, x + w - radius - tailHalfSpan)
    const p1 = anchor - tailHalfSpan
    const p2 = anchor + tailHalfSpan
    commands.push(`L ${fmt(p1)} ${fmt(y)}`)
    if (curvedTail) {
      commands.push(`Q ${fmt(p1)} ${fmt((y + ty) / 2)} ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`Q ${fmt(p2)} ${fmt((y + ty) / 2)} ${fmt(p2)} ${fmt(y)}`)
    } else {
      commands.push(`L ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`L ${fmt(p2)} ${fmt(y)}`)
    }
  }
  commands.push(`L ${fmt(x + w - radius)} ${fmt(y)}`)
  commands.push(`Q ${fmt(x + w)} ${fmt(y)} ${fmt(x + w)} ${fmt(y + radius)}`)

  if (activeTail && side === 'right') {
    const anchor = clamp(ty, y + radius + tailHalfSpan, y + h - radius - tailHalfSpan)
    const p1 = anchor - tailHalfSpan
    const p2 = anchor + tailHalfSpan
    commands.push(`L ${fmt(x + w)} ${fmt(p1)}`)
    if (curvedTail) {
      commands.push(`Q ${fmt((x + w + tx) / 2)} ${fmt(p1)} ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`Q ${fmt((x + w + tx) / 2)} ${fmt(p2)} ${fmt(x + w)} ${fmt(p2)}`)
    } else {
      commands.push(`L ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`L ${fmt(x + w)} ${fmt(p2)}`)
    }
  }
  commands.push(`L ${fmt(x + w)} ${fmt(y + h - radius)}`)
  commands.push(`Q ${fmt(x + w)} ${fmt(y + h)} ${fmt(x + w - radius)} ${fmt(y + h)}`)

  if (activeTail && side === 'bottom') {
    const anchor = clamp(tx, x + radius + tailHalfSpan, x + w - radius - tailHalfSpan)
    const pRight = anchor + tailHalfSpan
    const pLeft = anchor - tailHalfSpan
    commands.push(`L ${fmt(pRight)} ${fmt(y + h)}`)
    if (curvedTail) {
      commands.push(`Q ${fmt(pRight)} ${fmt((y + h + ty) / 2)} ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`Q ${fmt(pLeft)} ${fmt((y + h + ty) / 2)} ${fmt(pLeft)} ${fmt(y + h)}`)
    } else {
      commands.push(`L ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`L ${fmt(pLeft)} ${fmt(y + h)}`)
    }
  }
  commands.push(`L ${fmt(x + radius)} ${fmt(y + h)}`)
  commands.push(`Q ${fmt(x)} ${fmt(y + h)} ${fmt(x)} ${fmt(y + h - radius)}`)

  if (activeTail && side === 'left') {
    const anchor = clamp(ty, y + radius + tailHalfSpan, y + h - radius - tailHalfSpan)
    const pBottom = anchor + tailHalfSpan
    const pTop = anchor - tailHalfSpan
    commands.push(`L ${fmt(x)} ${fmt(pBottom)}`)
    if (curvedTail) {
      commands.push(`Q ${fmt((x + tx) / 2)} ${fmt(pBottom)} ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`Q ${fmt((x + tx) / 2)} ${fmt(pTop)} ${fmt(x)} ${fmt(pTop)}`)
    } else {
      commands.push(`L ${fmt(tx)} ${fmt(ty)}`)
      commands.push(`L ${fmt(x)} ${fmt(pTop)}`)
    }
  }
  commands.push(`L ${fmt(x)} ${fmt(y + radius)}`)
  commands.push(`Q ${fmt(x)} ${fmt(y)} ${fmt(x + radius)} ${fmt(y)}`)
  commands.push('Z')
  return commands.join(' ')
}

function buildThoughtCloudPath(x, y, w, h) {
  const cx = x + w / 2
  const cy = y + h / 2
  const rx = w / 2
  const ry = h / 2
  const lobes = 12
  const parts = [`M ${fmt(cx + rx * 0.92)} ${fmt(cy)}`]
  for (let i = 0; i < lobes; i++) {
    const a1 = (i / lobes) * Math.PI * 2
    const a2 = ((i + 1) / lobes) * Math.PI * 2
    const aMid = (a1 + a2) / 2
    const px = cx + rx * 0.92 * Math.cos(a2)
    const py = cy + ry * 0.92 * Math.sin(a2)
    const ctrlX = cx + rx * 1.15 * Math.cos(aMid)
    const ctrlY = cy + ry * 1.18 * Math.sin(aMid)
    parts.push(`Q ${fmt(ctrlX)} ${fmt(ctrlY)} ${fmt(px)} ${fmt(py)}`)
  }
  parts.push('Z')
  return parts.join(' ')
}

function buildThoughtDots(cx, cy, w, h, tx, ty) {
  const dx = tx - cx
  const dy = ty - cy
  const dist = Math.hypot(dx, dy)
  if (dist < 1) return []
  const ux = dx / dist
  const uy = dy / dist
  const boundaryDist = 1 / Math.hypot(ux / Math.max(1, w / 2), uy / Math.max(1, h / 2))
  if (dist <= boundaryDist * 1.05) return []
  const baseScale = clamp(Math.min(w, h) / 140, 0.8, 1.8)
  const radii = [11 * baseScale, 7.5 * baseScale, 4.5 * baseScale]
  const tFractions = [0.24, 0.56, 0.86]
  const startDist = boundaryDist + 14 * baseScale
  const availableSpan = Math.max(24, dist - startDist)
  return radii.map((r, idx) => {
    const d = startDist + availableSpan * tFractions[idx]
    return { cx: cx + ux * d, cy: cy + uy * d, r }
  })
}

function buildShoutPath(x, y, w, h, tx, ty, showTail) {
  const cx = x + w / 2
  const cy = y + h / 2
  const rx = w / 2
  const ry = h / 2
  const totalPoints = 28
  const targetAngle = Math.atan2(ty - cy, tx - cx)
  const distToTip = Math.hypot(tx - cx, ty - cy)
  const boundaryDist = Math.hypot(rx * Math.cos(targetAngle), ry * Math.sin(targetAngle))
  const extendTail = showTail && distToTip > boundaryDist * 1.05

  let bestSpikeIdx = -1
  if (extendTail) {
    let minDiff = Infinity
    for (let i = 0; i < totalPoints; i += 2) {
      const a = (i / totalPoints) * Math.PI * 2
      let diff = Math.abs(a - targetAngle)
      if (diff > Math.PI) diff = Math.PI * 2 - diff
      if (diff < minDiff) {
        minDiff = diff
        bestSpikeIdx = i
      }
    }
  }

  const pts = []
  for (let i = 0; i < totalPoints; i++) {
    if (i === bestSpikeIdx) {
      pts.push(`${i === 0 ? 'M' : 'L'} ${fmt(tx)} ${fmt(ty)}`)
      continue
    }
    const a = (i / totalPoints) * Math.PI * 2
    const isOuter = i % 2 === 0
    const mult = isOuter ? (i % 4 === 0 ? 1.06 : 0.98) : 0.78
    const px = cx + rx * mult * Math.cos(a)
    const py = cy + ry * mult * Math.sin(a)
    pts.push(`${i === 0 ? 'M' : 'L'} ${fmt(px)} ${fmt(py)}`)
  }
  pts.push('Z')
  return pts.join(' ')
}

function buildPixelPath(x, y, w, h, tx, ty, showTail) {
  const step = Math.round(clamp(Math.min(w, h) * 0.065, 8, 14))
  const cx = x + w / 2
  const cy = y + h / 2
  const { side, isOutside } = resolveTailEdge(cx, cy, w, h, tx, ty)
  const activeTail = showTail && isOutside
  const tailHalf = step * 2
  const parts = [`M ${fmt(x + step * 2)} ${fmt(y)}`]

  if (activeTail && side === 'top') {
    const anchor = Math.round(clamp(tx, x + step * 4, x + w - step * 4))
    parts.push(`L ${fmt(anchor - tailHalf)} ${fmt(y)}`)
    parts.push(`L ${fmt(anchor - tailHalf)} ${fmt(y - step)}`)
    parts.push(`L ${fmt(tx)} ${fmt(y - step)}`)
    parts.push(`L ${fmt(tx)} ${fmt(ty)}`)
    parts.push(`L ${fmt(anchor + step)} ${fmt(ty)}`)
    parts.push(`L ${fmt(anchor + step)} ${fmt(y)}`)
  }
  parts.push(`L ${fmt(x + w - step * 2)} ${fmt(y)}`)
  parts.push(`L ${fmt(x + w - step * 2)} ${fmt(y + step)}`)
  parts.push(`L ${fmt(x + w - step)} ${fmt(y + step)}`)
  parts.push(`L ${fmt(x + w - step)} ${fmt(y + step * 2)}`)
  parts.push(`L ${fmt(x + w)} ${fmt(y + step * 2)}`)

  if (activeTail && side === 'right') {
    const anchor = Math.round(clamp(ty, y + step * 4, y + h - step * 4))
    parts.push(`L ${fmt(x + w)} ${fmt(anchor - tailHalf)}`)
    parts.push(`L ${fmt(tx)} ${fmt(ty)}`)
    parts.push(`L ${fmt(x + w)} ${fmt(anchor + tailHalf)}`)
  }
  parts.push(`L ${fmt(x + w)} ${fmt(y + h - step * 2)}`)
  parts.push(`L ${fmt(x + w - step)} ${fmt(y + h - step * 2)}`)
  parts.push(`L ${fmt(x + w - step)} ${fmt(y + h - step)}`)
  parts.push(`L ${fmt(x + w - step * 2)} ${fmt(y + h - step)}`)
  parts.push(`L ${fmt(x + w - step * 2)} ${fmt(y + h)}`)

  if (activeTail && side === 'bottom') {
    const anchor = Math.round(clamp(tx, x + step * 4, x + w - step * 4))
    parts.push(`L ${fmt(anchor + tailHalf)} ${fmt(y + h)}`)
    parts.push(`L ${fmt(anchor + tailHalf)} ${fmt(y + h + step)}`)
    parts.push(`L ${fmt(tx)} ${fmt(y + h + step)}`)
    parts.push(`L ${fmt(tx)} ${fmt(ty)}`)
    parts.push(`L ${fmt(anchor - step)} ${fmt(ty)}`)
    parts.push(`L ${fmt(anchor - step)} ${fmt(y + h)}`)
  }
  parts.push(`L ${fmt(x + step * 2)} ${fmt(y + h)}`)
  parts.push(`L ${fmt(x + step * 2)} ${fmt(y + h - step)}`)
  parts.push(`L ${fmt(x + step)} ${fmt(y + h - step)}`)
  parts.push(`L ${fmt(x + step)} ${fmt(y + h - step * 2)}`)
  parts.push(`L ${fmt(x)} ${fmt(y + h - step * 2)}`)

  if (activeTail && side === 'left') {
    const anchor = Math.round(clamp(ty, y + step * 4, y + h - step * 4))
    parts.push(`L ${fmt(x)} ${fmt(anchor + tailHalf)}`)
    parts.push(`L ${fmt(tx)} ${fmt(ty)}`)
    parts.push(`L ${fmt(x)} ${fmt(anchor - tailHalf)}`)
  }
  parts.push(`L ${fmt(x)} ${fmt(y + step * 2)}`)
  parts.push(`L ${fmt(x + step)} ${fmt(y + step * 2)}`)
  parts.push(`L ${fmt(x + step)} ${fmt(y + step)}`)
  parts.push(`L ${fmt(x + step * 2)} ${fmt(y + step)}`)
  parts.push('Z')
  return parts.join(' ')
}

const TAIL_PRESETS = [
  { id: 'bl', label: 'Bottom Left Tail', tip: { x: 30, y: 84 }, showTail: true },
  { id: 'bc', label: 'Bottom Center Tail', tip: { x: 50, y: 86 }, showTail: true },
  { id: 'br', label: 'Bottom Right Tail', tip: { x: 70, y: 84 }, showTail: true },
  { id: 'tl', label: 'Top Left Tail', tip: { x: 30, y: 16 }, showTail: true },
  { id: 'tr', label: 'Top Right Tail', tip: { x: 70, y: 16 }, showTail: true },
  { id: 'left', label: 'Left Side Tail', tip: { x: 8, y: 50 }, showTail: true },
  { id: 'right', label: 'Right Side Tail', tip: { x: 92, y: 50 }, showTail: true },
  { id: 'none', label: 'No Tail', tip: { x: 50, y: 82 }, showTail: false },
]

const THEME_PRESETS = [
  {
    id: 'white',
    label: 'White',
    bgColor: '#FFFFFF',
    textColor: '#111827',
    borderColor: '#111827',
    fillOpacity: 1,
  },
  {
    id: 'dark',
    label: 'Dark',
    bgColor: '#18181B',
    textColor: '#F9FAFB',
    borderColor: '#F9FAFB',
    fillOpacity: 1,
  },
  {
    id: 'yellow',
    label: 'Yellow',
    bgColor: '#FEF08A',
    textColor: '#111827',
    borderColor: '#111827',
    fillOpacity: 1,
  },
  {
    id: 'blue',
    label: 'Blue',
    bgColor: '#2563EB',
    textColor: '#FFFFFF',
    borderColor: '#1E40AF',
    fillOpacity: 1,
  },
  {
    id: 'clear',
    label: 'Outline Transparent',
    bgColor: '#FFFFFF',
    textColor: '#111827',
    borderColor: '#111827',
    fillOpacity: 0.08,
  },
]

const FEATURED_SLUGS = {
  'classic-bl-white': 'blank-classic-speech-bubble-png',
  'classic-br-white': 'classic-speech-bubble-right-png',
  'thought-bl-white': 'thought-bubble-cloud-png',
  'thought-br-white': 'thought-bubble-right-png',
  'shout-bl-yellow': 'shout-bubble-png',
  'manga-bl-white': 'manga-speech-bubble-png',
  'shout-br-white': 'anime-scream-bubble-png',
  'whisper-bl-white': 'whisper-dashed-bubble-png',
  'chat-blue-bl-blue': 'blue-chat-bubble-png',
  'pixel-bl-white': 'pixel-speech-bubble-png',
  'classic-bl-dark': 'dark-mode-speech-bubble-png',
  'classic-bl-clear': 'transparent-outline-bubble-png',
}

function buildCatalogSpecs() {
  const specs = []
  const addSet = (category, style, styleLabel, tailIds, themeIds, strokeWidth = 6) => {
    for (const tailId of tailIds) {
      const tail = TAIL_PRESETS.find((t) => t.id === tailId)
      for (const themeId of themeIds) {
        const theme = THEME_PRESETS.find((t) => t.id === themeId)
        if (!tail || !theme) continue
        const id = `${style}-${tail.id}-${theme.id}`
        const featuredSlug = FEATURED_SLUGS[id]
        specs.push({
          id,
          title: `${theme.label} ${styleLabel} (${tail.label})`,
          alt: `Transparent ${theme.label.toLowerCase()} ${styleLabel.toLowerCase()} PNG with ${tail.label.toLowerCase()}`,
          category,
          style,
          tailDirection: tail.id,
          tailLabel: tail.label,
          tailTip: tail.tip,
          showTail: tail.showTail,
          themeId: theme.id,
          themeLabel: theme.label,
          bgColor: theme.bgColor,
          textColor: theme.textColor,
          borderColor: theme.borderColor,
          fillOpacity: theme.fillOpacity,
          strokeWidth,
          ...(featuredSlug ? { featuredSlug } : {}),
        })
      }
    }
  }

  // 1. Speech (28 items)
  addSet('speech', 'classic', 'Classic Speech Bubble', ['bl', 'bc', 'br', 'tl', 'tr', 'left', 'right'], ['white', 'dark', 'clear'], 6)
  addSet('speech', 'whisper', 'Whisper Dashed Bubble', ['bl', 'br', 'tl', 'right'], ['white'], 4)
  addSet('speech', 'classic', 'Classic Yellow Bubble', ['bl', 'br', 'bc'], ['yellow'], 6)

  // 2. Thought (20 items)
  addSet('thought', 'thought', 'Thought Cloud Bubble', ['bl', 'bc', 'br', 'tl', 'tr'], ['white', 'dark', 'yellow', 'clear'], 5)

  // 3. Text (18 items)
  addSet('text', 'chat-blue', 'Chat Bubble', ['bl', 'br', 'left', 'right'], ['blue', 'white', 'dark'], 4)
  addSet('text', 'pixel', 'Pixel RPG Box', ['bl', 'br', 'bc'], ['white', 'dark'], 5)

  // 4. Manga (18 items)
  addSet('manga', 'manga', 'Manga Speech Box', ['bl', 'bc', 'br', 'tl', 'tr'], ['white', 'dark'], 7)
  addSet('manga', 'shout', 'Shout Burst Bubble', ['bl', 'br', 'tl', 'right'], ['yellow', 'white'], 6)

  return specs
}

function renderSpecToSvg(spec, size = 512) {
  const isVerticalTail = spec.tailDirection === 'tl' || spec.tailDirection === 'tr'
  const isBottomTail = spec.tailDirection === 'bl' || spec.tailDirection === 'bc' || spec.tailDirection === 'br'
  const isLeftTail = spec.tailDirection === 'left'
  const isRightTail = spec.tailDirection === 'right'

  const w = size * 0.72
  const h = size * 0.44
  const x = isLeftTail ? size * 0.22 : isRightTail ? size * 0.06 : (size - w) / 2
  const y = isVerticalTail ? size * 0.34 : isBottomTail ? size * 0.14 : (size - h) / 2
  const tx = (spec.tailTip.x / 100) * size
  const ty = (spec.tailTip.y / 100) * size
  const stroke = Math.max(3, Math.round((spec.strokeWidth / 6) * (size / 82)))

  let pathD = ''
  let extraCircles = []
  let dash = ''

  if (spec.style === 'thought') {
    pathD = buildThoughtCloudPath(x, y, w, h)
    if (spec.showTail) {
      extraCircles = buildThoughtDots(x + w / 2, y + h / 2, w, h, tx, ty)
    }
  } else if (spec.style === 'shout') {
    pathD = buildShoutPath(x, y, w, h, tx, ty, spec.showTail)
  } else if (spec.style === 'manga') {
    pathD = buildRoundedRectWithTailPath(x, y, w, h, 8, tx, ty, spec.showTail, false)
  } else if (spec.style === 'whisper') {
    pathD = buildRoundedRectWithTailPath(x, y, w, h, 36, tx, ty, spec.showTail, false)
    dash = `stroke-dasharray="${Math.round(size * 0.028)} ${Math.round(size * 0.018)}"`
  } else if (spec.style === 'chat-blue') {
    pathD = buildRoundedRectWithTailPath(x, y, w, h, 42, tx, ty, spec.showTail, true)
  } else if (spec.style === 'pixel') {
    pathD = buildPixelPath(x, y, w, h, tx, ty, spec.showTail)
  } else {
    pathD = buildRoundedRectWithTailPath(x, y, w, h, 44, tx, ty, spec.showTail, false)
  }

  const circlesSvg = extraCircles
    .map(
      (c) =>
        `<circle cx="${fmt(c.cx)}" cy="${fmt(c.cy)}" r="${fmt(c.r)}" fill="${spec.bgColor}" fill-opacity="${spec.fillOpacity}" stroke="${spec.borderColor}" stroke-width="${stroke}" />`,
    )
    .join('\n  ')

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <path d="${pathD}" fill="${spec.bgColor}" fill-opacity="${spec.fillOpacity}" stroke="${spec.borderColor}" stroke-width="${stroke}" ${dash} stroke-linejoin="round" stroke-linecap="round" />
  ${circlesSvg}
</svg>`
}

function renderPngBytes(svgString, size) {
  const resvg = new Resvg(svgString, {
    fitTo: { mode: 'width', value: size },
    background: 'rgba(0, 0, 0, 0)',
  })
  return resvg.render().asPng()
}

function buildImageSitemap(catalog) {
  const categoryUrls = {
    speech: `${SITE_URL}/speech-bubble-png/`,
    thought: `${SITE_URL}/thought-bubble-png/`,
    text: `${SITE_URL}/text-bubble-png/`,
    manga: `${SITE_URL}/manga-speech-bubble-png/`,
  }

  const grouped = {
    speech: [],
    thought: [],
    text: [],
    manga: [],
  }

  for (const item of catalog) {
    grouped[item.category].push(item)
  }

  const urlBlocks = []

  for (const [cat, items] of Object.entries(grouped)) {
    const imagesXml = items
      .map(
        (item) => `    <image:image>
      <image:loc>${SITE_URL}${item.png512}</image:loc>
      <image:title>${item.title.replace(/&/g, '&amp;')}</image:title>
      <image:caption>${item.alt.replace(/&/g, '&amp;')}</image:caption>
    </image:image>`,
      )
      .join('\n')
    urlBlocks.push(`  <url>
    <loc>${categoryUrls[cat]}</loc>
${imagesXml}
  </url>`)
  }

  for (const item of catalog) {
    if (!item.featuredSlug) continue
    urlBlocks.push(`  <url>
    <loc>${SITE_URL}/bubbles/${item.featuredSlug}/</loc>
    <image:image>
      <image:loc>${SITE_URL}${item.png1024 || item.png512}</image:loc>
      <image:title>${item.title.replace(/&/g, '&amp;')}</image:title>
      <image:caption>${item.alt.replace(/&/g, '&amp;')}</image:caption>
    </image:image>
  </url>`)
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlBlocks.join('\n')}
</urlset>
`
}

function runCheck() {
  if (!fs.existsSync(CATALOG_OUT)) {
    throw new Error(`Missing catalog: ${CATALOG_OUT}`)
  }
  if (!fs.existsSync(IMAGE_SITEMAP_OUT)) {
    throw new Error(`Missing image sitemap: ${IMAGE_SITEMAP_OUT}`)
  }
  const catalog = JSON.parse(fs.readFileSync(CATALOG_OUT, 'utf8'))
  if (!Array.isArray(catalog) || catalog.length < 80) {
    throw new Error(`Expected >= 80 PNG assets in catalog, got ${catalog?.length}`)
  }

  const featured = catalog.filter((item) => Boolean(item.featuredSlug))
  if (featured.length !== 12) {
    throw new Error(`Expected 12 featured bubble pages, got ${featured.length}`)
  }

  const sitemapXml = fs.readFileSync(IMAGE_SITEMAP_OUT, 'utf8')
  for (const item of catalog) {
    const p512 = path.join('public', item.png512)
    if (!fs.existsSync(p512) || fs.statSync(p512).size === 0) {
      throw new Error(`Missing or empty PNG: ${p512}`)
    }
    if (item.png1024) {
      const p1024 = path.join('public', item.png1024)
      if (!fs.existsSync(p1024) || fs.statSync(p1024).size === 0) {
        throw new Error(`Missing or empty 1024px PNG: ${p1024}`)
      }
    }
    if (!sitemapXml.includes(`${SITE_URL}${item.png512}`)) {
      throw new Error(`Missing ${item.png512} in ${IMAGE_SITEMAP_OUT}`)
    }
  }
  console.log(`Verified ${catalog.length} transparent PNG catalog items (${featured.length} featured) and image-sitemap.xml.`)
}

function runGenerate() {
  fs.mkdirSync(PUBLIC_BUBBLES_DIR, { recursive: true })
  fs.mkdirSync(path.dirname(CATALOG_OUT), { recursive: true })

  const specs = buildCatalogSpecs()
  const catalog = []

  for (const spec of specs) {
    const svg512 = renderSpecToSvg(spec, 512)
    const png512Buf = renderPngBytes(svg512, 512)
    const png512Rel = `/assets/bubbles/${spec.id}-512.png`
    fs.writeFileSync(path.join('public', png512Rel), png512Buf)

    let png1024Rel
    if (spec.featuredSlug) {
      const svg1024 = renderSpecToSvg(spec, 1024)
      const png1024Buf = renderPngBytes(svg1024, 1024)
      png1024Rel = `/assets/bubbles/${spec.id}-1024.png`
      fs.writeFileSync(path.join('public', png1024Rel), png1024Buf)
    }

    catalog.push({
      ...spec,
      png512: png512Rel,
      ...(png1024Rel ? { png1024: png1024Rel } : {}),
      bytes512: png512Buf.length,
    })
  }

  fs.writeFileSync(CATALOG_OUT, JSON.stringify(catalog, null, 2) + '\n')
  fs.writeFileSync(IMAGE_SITEMAP_OUT, buildImageSitemap(catalog))
  console.log(`Generated ${catalog.length} catalog entries and ${catalog.filter((i) => i.png1024).length} 1024px variants in ${PUBLIC_BUBBLES_DIR}.`)
}

if (process.argv.includes('--check')) {
  runCheck()
} else {
  runGenerate()
}
