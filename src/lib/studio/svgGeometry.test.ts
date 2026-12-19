import { describe, expect, it } from 'vitest'
import {
  computeBubbleGeometry,
  computeContentBoundingBox,
  computeCutoutPaths,
  computeCutoutStrokeWidth,
} from './svgGeometry'
import { BUBBLE_STYLES, DEFAULT_CUTOUT_CONFIG, FONT_STACKS, type BubbleItem } from './types'

const baseBubble: BubbleItem = {
  id: 'b-1',
  style: 'classic',
  text: 'Hello',
  x: 50,
  y: 40,
  width: 40,
  height: 24,
  tailTip: { x: 45, y: 72 },
  showTail: true,
  font: 'meme',
  fontSize: 28,
  bgColor: '#FFFFFF',
  textColor: '#111827',
  borderColor: '#111827',
  strokeWidth: 4,
  opacity: 1,
}

describe('svgGeometry', () => {
  it('generates valid closed paths and textBoxes for all 8 bubble styles', () => {
    for (const meta of BUBBLE_STYLES) {
      const geo = computeBubbleGeometry(
        {
          ...baseBubble,
          style: meta.id,
          showTail: meta.defaultShowTail,
        },
        800,
        600,
      )

      expect(geo.path.startsWith('M ')).toBe(true)
      expect(geo.path.endsWith('Z')).toBe(true)
      expect(geo.textBox.width).toBeGreaterThan(0)
      expect(geo.textBox.height).toBeGreaterThan(0)
      if (meta.id === 'thought') {
        expect(geo.extraCircles).toHaveLength(3)
      }
      if (meta.id === 'whisper') {
        expect(geo.strokeDasharray).toBe('9 6')
      }
    }
  })

  it('supports 360-degree tail tip quadrants (top, right, bottom, left)', () => {
    const tips = [
      { x: 50, y: 5 },
      { x: 92, y: 40 },
      { x: 50, y: 85 },
      { x: 8, y: 40 },
    ]
    for (const tip of tips) {
      const geo = computeBubbleGeometry({ ...baseBubble, tailTip: tip }, 800, 600)
      expect(geo.path).toContain(`${(tip.x / 100) * 800}`)
    }
  })

  it('computes cutout paths for top, bottom, and both positions', () => {
    const topOnly = computeCutoutPaths(DEFAULT_CUTOUT_CONFIG, 800, 600)
    expect(topOnly.topPath).not.toBeNull()
    expect(topOnly.bottomPath).toBeNull()
    expect(topOnly.topPath).toContain('Q ')

    expect(computeCutoutStrokeWidth('slim', 800)).toBeLessThan(
      computeCutoutStrokeWidth('normal', 800),
    )
    expect(computeCutoutStrokeWidth('normal', 800)).toBeLessThan(
      computeCutoutStrokeWidth('big', 800),
    )
    expect(computeCutoutStrokeWidth('big', 800)).toBe(15)

    const both = computeCutoutPaths(
      { ...DEFAULT_CUTOUT_CONFIG, position: 'both', shape: 'boxy', tailAlign: 'right' },
      800,
      600,
    )
    expect(both.topPath).not.toBeNull()
    expect(both.bottomPath).not.toBeNull()
    expect(both.topPath).toContain('Q ')
    expect(both.bottomPath).toContain('Q ')
  })

  it('scales discord-cutout tail width proportionally on high-res canvases without clamping at 64px', () => {
    const extractRoundedTailSpan = (canvasW: number, canvasH: number): number => {
      const geo = computeCutoutPaths(
        { ...DEFAULT_CUTOUT_CONFIG, shape: 'rounded', position: 'top', tailAlign: 'center' },
        canvasW,
        canvasH,
      )
      const match = geo.topPath?.match(/Q [-\d.]+ [-\d.]+ ([-\d.]+) [-\d.]+ L [-\d.]+ [-\d.]+ L ([-\d.]+) [-\d.]+/)
      expect(match).not.toBeNull()
      return Number(match![2]) - Number(match![1])
    }

    const span800 = extractRoundedTailSpan(800, 600)
    const span2048 = extractRoundedTailSpan(2048, 1536)
    const ratio800 = span800 / 800
    const ratio2048 = span2048 / 2048

    expect(span2048).toBeGreaterThan(200)
    expect(Math.abs(ratio2048 - ratio800)).toBeLessThan(0.01)
  })

  it('draws manga as an oval arc and pixel tails orthogonally on all 4 sides', () => {
    const mangaGeo = computeBubbleGeometry(
      { ...baseBubble, style: 'manga', showTail: true },
      800,
      600,
    )
    expect(mangaGeo.path).toContain('A ')

    const tips = [
      { x: 50, y: 5 },
      { x: 92, y: 40 },
      { x: 50, y: 85 },
      { x: 8, y: 40 },
    ]
    for (const tip of tips) {
      const pixelGeo = computeBubbleGeometry(
        { ...baseBubble, style: 'pixel', tailTip: tip, showTail: true },
        800,
        600,
      )
      const coords = Array.from(pixelGeo.path.matchAll(/[ML]\s+(-?[\d.]+)\s+(-?[\d.]+)/g)).map(
        (m) => [Number(m[1]), Number(m[2])] as const,
      )
      expect(coords.length).toBeGreaterThan(8)
      for (let i = 1; i < coords.length; i++) {
        const [x0, y0] = coords[i - 1]
        const [x1, y1] = coords[i]
        expect(Math.abs(x1 - x0) < 0.01 || Math.abs(y1 - y0) < 0.01).toBe(true)
      }
    }
  })

  it('exposes all 5 self-hosted bubble fonts including pixel', () => {
    expect(Object.keys(FONT_STACKS)).toEqual(['meme', 'comic', 'manga', 'clean', 'pixel'])
    expect(FONT_STACKS.manga.family).not.toContain('Trebuchet')
    expect(FONT_STACKS.pixel.cssVar).toBe('--font-pixel')
  })

  it('computes tight bounding box covering bubble and tail tip', () => {
    const bbox = computeContentBoundingBox([baseBubble], 800, 600, 16)
    expect(bbox.x).toBeLessThan(240)
    expect(bbox.y).toBeLessThan(168)
    expect(bbox.y + bbox.height).toBeGreaterThanOrEqual(432)
    expect(bbox.width).toBeLessThan(800)
  })
})
