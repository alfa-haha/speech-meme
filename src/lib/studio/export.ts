import { GIFEncoder, applyPalette, quantize } from 'gifenc'
import { ensureBubbleFontsLoaded, renderCompositionToCanvas } from './renderCanvas'
import type { StudioDocumentState } from './types'

export interface StudioExportResult {
  blob: Blob
  dataUrl: string
  width: number
  height: number
  size: number
  filename: string
}

export async function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = (err) => reject(new Error(`Failed to load image: ${String(err)}`))
    img.src = src
  })
}

async function resolveExportSource(
  state: StudioDocumentState,
): Promise<CanvasImageSource | null> {
  if (state.media.kind === 'transparent' || state.media.kind === 'empty') {
    return null
  }
  if (state.media.kind === 'image') {
    return loadImageElement(state.media.src)
  }
  const frame = state.media.frames[state.media.currentFrameIndex] ?? state.media.frames[0]
  if (!frame) return loadImageElement(state.media.src)
  const temp = document.createElement('canvas')
  temp.width = frame.width
  temp.height = frame.height
  const tctx = temp.getContext('2d')
  if (tctx) {
    const imgData = new ImageData(
      new Uint8ClampedArray(frame.patch),
      frame.width,
      frame.height,
    )
    tctx.putImageData(imgData, 0, 0)
  }
  return temp
}

export function getExportDimensions(
  state: StudioDocumentState,
  multiplier?: number,
): { w: number; h: number } {
  const srcW = state.media.width || 800
  const srcH = state.media.height || 600
  // Keep photo/GIF exports at 1x to avoid upscaling blur; render blank transparent stickers crisp at 2x
  const defaultMult = state.media.kind === 'transparent' ? 2 : 1
  const targetMult = multiplier ?? defaultMult
  const maxDim = 2048
  const rawW = srcW * targetMult
  const rawH = srcH * targetMult
  const cap = Math.min(1, maxDim / Math.max(1, rawW, rawH))
  return {
    w: Math.max(1, Math.round(rawW * cap)),
    h: Math.max(1, Math.round(rawH * cap)),
  }
}

export async function exportStudioPNG(
  state: StudioDocumentState,
  multiplier?: number,
): Promise<StudioExportResult> {
  await ensureBubbleFontsLoaded(state)
  const bg = await resolveExportSource(state)
  const { w, h } = getExportDimensions(state, multiplier)
  const canvas = renderCompositionToCanvas(state, bg, {
    targetWidth: w,
    targetHeight: h,
    maxSidePx: 2048,
  })

  const dataUrl = canvas.toDataURL('image/png', 0.92)
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Failed to encode PNG'))),
      'image/png',
      0.92,
    )
  })

  return {
    blob,
    dataUrl,
    width: canvas.width,
    height: canvas.height,
    size: blob.size,
    filename: 'speechmeme-bubble.png',
  }
}

export async function exportStudioStaticGIF(
  state: StudioDocumentState,
  maxWidth = 720,
): Promise<StudioExportResult> {
  await ensureBubbleFontsLoaded(state)
  const bg = await resolveExportSource(state)
  const aspect = (state.media.height || 600) / Math.max(1, state.media.width || 800)
  const targetWidth = Math.min(maxWidth, Math.max(320, state.media.width || 800))
  const targetHeight = Math.max(1, Math.round(targetWidth * aspect))

  const canvas = renderCompositionToCanvas(state, bg, {
    targetWidth,
    targetHeight,
    maxSidePx: maxWidth,
  })
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) {
    throw new Error('Failed to read export canvas context')
  }

  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const palette = quantize(imageData.data, 256, {
    format: 'rgba4444',
    oneBitAlpha: true,
    clearAlpha: true,
    clearAlphaThreshold: 0,
    clearAlphaColor: 0,
  })
  const index = applyPalette(imageData.data, palette, 'rgba4444')
  const transparentIndex = palette.findIndex((color) => color[3] === 0)

  const gif = GIFEncoder()
  gif.writeFrame(index, canvas.width, canvas.height, {
    palette,
    transparent: transparentIndex >= 0,
    transparentIndex,
  })
  gif.finish()

  const bytes = gif.bytesView()
  const blob = new Blob([Uint8Array.from(bytes)], { type: 'image/gif' })
  const dataUrl = URL.createObjectURL(blob)

  return {
    blob,
    dataUrl,
    width: canvas.width,
    height: canvas.height,
    size: blob.size,
    filename: 'speechmeme-discord.gif',
  }
}

export function downloadExportResult(result: StudioExportResult): void {
  const link = document.createElement('a')
  link.href = result.dataUrl
  link.download = result.filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)

  if (result.dataUrl.startsWith('blob:')) {
    window.setTimeout(() => URL.revokeObjectURL(result.dataUrl), 1000)
  }
}
