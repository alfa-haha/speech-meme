import { describe, expect, it } from 'vitest'
import { getExportDimensions } from './export'
import type { StudioDocumentState } from './types'

const baseState: StudioDocumentState = {
  mode: 'free-bubbles',
  media: { kind: 'transparent', width: 800, height: 600 },
  bubbles: [],
  selectedBubbleId: null,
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

describe('getExportDimensions', () => {
  it('keeps photo and GIF backgrounds at 1x without upscaling small images', () => {
    expect(
      getExportDimensions({
        ...baseState,
        media: { kind: 'image', src: 'data:image/png;base64,a', width: 600, height: 400 },
      }),
    ).toEqual({ w: 600, h: 400 })

    expect(
      getExportDimensions({
        ...baseState,
        media: {
          kind: 'gif',
          src: 'blob:g',
          width: 480,
          height: 360,
          frames: [],
          playing: false,
          currentFrameIndex: 0,
        },
      }),
    ).toEqual({ w: 480, h: 360 })
  })

  it('caps large photo exports to 2048px longest side', () => {
    expect(
      getExportDimensions({
        ...baseState,
        media: { kind: 'image', src: 'data:image/png;base64,a', width: 3000, height: 2000 },
      }),
    ).toEqual({ w: 2048, h: 1365 })

    expect(
      getExportDimensions({
        ...baseState,
        media: { kind: 'image', src: 'data:image/png;base64,a', width: 1080, height: 4096 },
      }),
    ).toEqual({ w: 540, h: 2048 })
  })

  it('keeps blank transparent sticker exports crisp at 2x (capped at 2048px)', () => {
    expect(
      getExportDimensions({
        ...baseState,
        media: { kind: 'transparent', width: 800, height: 600 },
      }),
    ).toEqual({ w: 1600, h: 1200 })

    expect(
      getExportDimensions({
        ...baseState,
        media: { kind: 'transparent', width: 1200, height: 900 },
      }),
    ).toEqual({ w: 2048, h: 1536 })
  })
})
