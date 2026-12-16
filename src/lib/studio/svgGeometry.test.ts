import { describe, expect, it } from 'vitest'
import {
  computeBubbleGeometry,
  computeContentBoundingBox,
  computeCutoutPaths,
} from './svgGeometry'
import { BUBBLE_STYLES, DEFAULT_CUTOUT_CONFIG, type BubbleItem } from './types'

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

    const both = computeCutoutPaths(
      { ...DEFAULT_CUTOUT_CONFIG, position: 'both', shape: 'boxy', tailAlign: 'right' },
      800,
      600,
    )
    expect(both.topPath).not.toBeNull()
    expect(both.bottomPath).not.toBeNull()
  })

  it('computes tight bounding box covering bubble and tail tip', () => {
    const bbox = computeContentBoundingBox([baseBubble], 800, 600, 16)
    expect(bbox.x).toBeLessThan(240)
    expect(bbox.y).toBeLessThan(168)
    expect(bbox.y + bbox.height).toBeGreaterThanOrEqual(432)
    expect(bbox.width).toBeLessThan(800)
  })
})
