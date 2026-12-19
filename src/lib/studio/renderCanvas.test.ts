import { describe, expect, it, vi } from 'vitest'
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
      defaultBubbleStyle: 'classic',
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

  it('does not draw free bubbles when mode is discord-cutout even if state.bubbles is non-empty', () => {
    const state: StudioDocumentState = {
      mode: 'discord-cutout',
      media: { kind: 'image', src: 'data:image/png;base64,abc', width: 800, height: 600 },
      bubbles: [
        {
          id: 'hidden-bubble',
          style: 'classic',
          text: 'SHOULD NOT RENDER',
          x: 50,
          y: 30,
          width: 48,
          height: 22,
          tailTip: { x: 44, y: 55 },
          showTail: true,
          font: 'meme',
          fontSize: 30,
          bgColor: '#FFFFFF',
          textColor: '#111827',
          borderColor: '#111827',
          strokeWidth: 4,
          opacity: 1,
        },
      ],
      selectedBubbleId: 'hidden-bubble',
      cutout: {
        renderStyle: 'cutout',
        shape: 'rounded',
        position: 'top',
        tailAlign: 'left',
        depth: 'normal',
      },
      discordPreview: true,
      defaultBubbleStyle: 'classic',
    }

    const origGetContext = HTMLCanvasElement.prototype.getContext
    const noop = () => {}
    const fillText = vi.fn()
    const strokeText = vi.fn()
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
      fillText,
      strokeText,
    } as unknown as CanvasRenderingContext2D

    HTMLCanvasElement.prototype.getContext = (() => fakeCtx) as typeof origGetContext
    try {
      renderCompositionToCanvas(state, null, { targetWidth: 800, targetHeight: 600 })
      expect(fillText).not.toHaveBeenCalled()
      expect(strokeText).not.toHaveBeenCalled()
    } finally {
      HTMLCanvasElement.prototype.getContext = origGetContext
    }
  })
})
