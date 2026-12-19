import { describe, expect, it, vi } from 'vitest'
import { GIFEncoder, applyPalette, quantize } from 'gifenc'
import {
  decodeGifArrayBuffer,
  downsampleFrames,
  exportStudioAnimatedGIF,
  GIF_MAX_FRAMES,
} from './gifPipeline'
import type { StudioDocumentState } from './types'

function buildSampleGifBuffer(frameCount: number, width = 64, height = 64): ArrayBuffer {
  const gif = GIFEncoder()
  for (let f = 0; f < frameCount; f++) {
    const rgba = new Uint8ClampedArray(width * height * 4)
    for (let i = 0; i < width * height; i++) {
      const p = i * 4
      rgba[p] = (f * 60) % 255
      rgba[p + 1] = 120
      rgba[p + 2] = 220
      rgba[p + 3] = 255
    }
    const palette = quantize(rgba, 32, { format: 'rgba4444', oneBitAlpha: true })
    const index = applyPalette(rgba, palette, 'rgba4444')
    gif.writeFrame(index, width, height, { palette, delay: 80, repeat: 0 })
  }
  gif.finish()
  return Uint8Array.from(gif.bytesView()).buffer
}

describe('gifPipeline', () => {
  it('conserves total animation duration and caps frame count in downsampleFrames', () => {
    const input = Array.from({ length: 120 }, () => ({ id: 1, delayMs: 30 }))
    const totalIn = input.reduce((acc, item) => acc + item.delayMs, 0)

    const out = downsampleFrames(input, GIF_MAX_FRAMES, 67)
    const totalOut = out.reduce((acc, item) => acc + item.delayMs, 0)

    expect(out.length).toBeLessThanOrEqual(GIF_MAX_FRAMES)
    expect(totalOut).toBe(totalIn)
  })

  it('decodes multi-frame GIF buffers with disposal handling and dimension cap', () => {
    const buffer = buildSampleGifBuffer(6, 640, 480)
    const decoded = decodeGifArrayBuffer(buffer, { maxWidth: 480 })

    expect(decoded.width).toBe(480)
    expect(decoded.height).toBe(360)
    expect(decoded.frames).toHaveLength(6)
    expect(decoded.frames[0].patch).toHaveLength(480 * 360 * 4)
  })

  it('caps longest side of portrait GIFs to 480px and returns matching output dimensions', async () => {
    const buffer = buildSampleGifBuffer(3, 540, 960)
    const decoded = decodeGifArrayBuffer(buffer)

    expect(decoded.width).toBe(270)
    expect(decoded.height).toBe(480)
    expect(decoded.frames[0].patch).toHaveLength(270 * 480 * 4)

    const state: StudioDocumentState = {
      mode: 'discord-cutout',
      media: {
        kind: 'gif',
        src: 'blob:portrait',
        width: 540,
        height: 960,
        frames: decoded.frames,
        playing: true,
        currentFrameIndex: 0,
      },
      bubbles: [],
      selectedBubbleId: null,
      cutout: {
        renderStyle: 'cutout',
        shape: 'rounded',
        position: 'top',
        tailAlign: 'center',
        depth: 'normal',
      },
      discordPreview: false,
      defaultBubbleStyle: 'classic',
    }

    const origGetContext = HTMLCanvasElement.prototype.getContext
    const noop = () => {}
    const fakeCtx = {
      clearRect: noop,
      drawImage: noop,
      putImageData: noop,
      getImageData: (_x: number, _y: number, w: number, h: number) => ({
        data: new Uint8ClampedArray(w * h * 4).fill(200),
        width: w,
        height: h,
      }),
      save: noop,
      restore: noop,
      fill: noop,
      stroke: noop,
      beginPath: noop,
      arc: noop,
      setLineDash: noop,
      measureText: (t: string) => ({ width: t.length * 10 }),
      fillText: noop,
      strokeText: noop,
    } as unknown as CanvasRenderingContext2D

    HTMLCanvasElement.prototype.getContext = (() => fakeCtx) as typeof origGetContext
    try {
      const result = await exportStudioAnimatedGIF(state)
      expect(result.width).toBe(270)
      expect(result.height).toBe(480)
    } finally {
      HTMLCanvasElement.prototype.getContext = origGetContext
    }
  })

  it('encodes multi-frame animated GIF with valid GIF89a header and progress callback', async () => {
    const decoded = decodeGifArrayBuffer(buildSampleGifBuffer(4, 120, 120))
    const state: StudioDocumentState = {
      mode: 'discord-cutout',
      media: {
        kind: 'gif',
        src: 'blob:demo',
        width: decoded.width,
        height: decoded.height,
        frames: decoded.frames,
        playing: true,
        currentFrameIndex: 0,
      },
      bubbles: [],
      selectedBubbleId: null,
      cutout: {
        renderStyle: 'cutout',
        shape: 'rounded',
        position: 'top',
        tailAlign: 'center',
        depth: 'normal',
      },
      discordPreview: true,
      defaultBubbleStyle: 'classic',
    }

    const origGetContext = HTMLCanvasElement.prototype.getContext
    const noop = () => {}
    const fakeCtx = {
      clearRect: noop,
      drawImage: noop,
      putImageData: noop,
      getImageData: (_x: number, _y: number, w: number, h: number) => ({
        data: new Uint8ClampedArray(w * h * 4).fill(200),
        width: w,
        height: h,
      }),
      save: noop,
      restore: noop,
      fill: noop,
      stroke: noop,
      beginPath: noop,
      arc: noop,
      setLineDash: noop,
      measureText: (t: string) => ({ width: t.length * 10 }),
      fillText: noop,
      strokeText: noop,
    } as unknown as CanvasRenderingContext2D

    HTMLCanvasElement.prototype.getContext = (() => fakeCtx) as typeof origGetContext
    const onProgress = vi.fn()
    try {
      const result = await exportStudioAnimatedGIF(state, onProgress)
      expect(result.blob.type).toBe('image/gif')
      expect(result.dataUrl.startsWith('data:image/gif;base64,')).toBe(true)
      const buf = Buffer.from(result.dataUrl.split(',')[1], 'base64')
      const header = buf.subarray(0, 6).toString('ascii')

      expect(header).toBe('GIF89a')
      expect(result.filename).toBe('speechmeme-discord.gif')
      expect(onProgress).toHaveBeenCalled()
      expect(onProgress.mock.calls.at(-1)?.[0]).toBe(100)
    } finally {
      HTMLCanvasElement.prototype.getContext = origGetContext
    }
  })
})
