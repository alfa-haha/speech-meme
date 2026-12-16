import { describe, expect, it } from 'vitest'
import { renderCompositionToCanvas, wrapTextLines } from './renderCanvas'
import type { StudioDocumentState } from './types'

describe('renderCanvas', () => {
  it('wraps multiline and long text within maxWidth', () => {
    const lines = wrapTextLines(
      'Wait this is actually working\nSecond line',
      120,
      (seg) => seg.length * 10,
    )

    expect(lines.length).toBeGreaterThanOrEqual(3)
    expect(lines.every((line) => line.length * 10 <= 120)).toBe(true)
  })

  it('hard-breaks single extra-long tokens without spaces', () => {
    const lines = wrapTextLines('AAAAAAAAAAAAAAAAAAAA', 60, (seg) => seg.length * 10)
    expect(lines.length).toBeGreaterThan(1)
    expect(lines.every((line) => line.length <= 6)).toBe(true)
  })

  it('tightly crops transparent sticker mode exports around bubble bounds', () => {
    const state: StudioDocumentState = {
      mode: 'free-bubbles',
      media: { kind: 'transparent', width: 800, height: 600 },
      bubbles: [
        {
          id: 'b1',
          style: 'classic',
          text: 'Hi!',
          x: 50,
          y: 50,
          width: 30,
          height: 20,
          tailTip: { x: 45, y: 70 },
          showTail: true,
          font: 'meme',
          fontSize: 28,
          bgColor: '#FFFFFF',
          textColor: '#111827',
          borderColor: '#111827',
          strokeWidth: 4,
          opacity: 1,
        },
      ],
      selectedBubbleId: 'b1',
      cutout: {
        renderStyle: 'cutout',
        shape: 'rounded',
        position: 'top',
        tailAlign: 'left',
        depth: 'normal',
      },
      discordPreview: false,
    }

    // jsdom canvas 2d context stub check
    const origGetContext = HTMLCanvasElement.prototype.getContext
    const noop = () => {}
    const fakeCtx = {
      clearRect: noop,
      drawImage: noop,
      save: noop,
      restore: noop,
      fill: noop,
      stroke: noop,
      beginPath: noop,
      arc: noop,
      setLineDash: noop,
      measureText: (t: string) => ({ width: t.length * 12 }),
      fillText: noop,
      strokeText: noop,
    } as unknown as CanvasRenderingContext2D

    HTMLCanvasElement.prototype.getContext = (() => fakeCtx) as typeof origGetContext
    try {
      const out = renderCompositionToCanvas(state, null, { targetWidth: 800, targetHeight: 600 })
      expect(out.width).toBeLessThan(800)
      expect(out.height).toBeLessThan(600)
      expect(out.width).toBeGreaterThan(200)
    } finally {
      HTMLCanvasElement.prototype.getContext = origGetContext
    }
  })
})
