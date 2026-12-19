import { decompressFrames, parseGIF } from 'gifuct-js'
import { GIFEncoder, applyPalette, quantize } from 'gifenc'
import { ensureBubbleFontsLoaded, renderCompositionToCanvas } from './renderCanvas'
import type { StudioExportResult } from './export'
import type { GifFrameData, StudioDocumentState } from './types'

export const GIF_MAX_WIDTH = 480
export const GIF_MAX_FPS = 15
export const GIF_MIN_FRAME_DELAY_MS = Math.round(1000 / GIF_MAX_FPS) // ~67ms
export const GIF_MAX_FRAMES = 60
export const GIF_SAFE_MAX_BYTES = 9.5 * 1024 * 1024

export interface DecodedGifResult {
  width: number
  height: number
  frames: GifFrameData[]
}

export function normalizeFrameDelay(delayMs: number | undefined): number {
  if (!delayMs || !Number.isFinite(delayMs) || delayMs <= 0) {
    return 100
  }
  return Math.max(20, Math.round(delayMs))
}

/**
 * Downsample frames by dropping overly dense frames while accumulating their
 * durations so total animation duration stays conserved.
 */
export function downsampleFrames<T extends { delayMs: number }>(
  frames: T[],
  maxFrames = GIF_MAX_FRAMES,
  minDelayMs = GIF_MIN_FRAME_DELAY_MS,
): T[] {
  if (frames.length <= 1) {
    return frames.map((f) => ({ ...f, delayMs: normalizeFrameDelay(f.delayMs) }))
  }

  // First pass: merge adjacent frames shorter than minDelayMs
  const fpsMerged: T[] = []
  let accDelay = 0
  for (let i = 0; i < frames.length; i++) {
    const f = frames[i]
    accDelay += normalizeFrameDelay(f.delayMs)
    const isLast = i === frames.length - 1
    if (accDelay >= minDelayMs || isLast) {
      if (fpsMerged.length === 0 || accDelay >= minDelayMs) {
        fpsMerged.push({ ...f, delayMs: accDelay })
        accDelay = 0
      } else {
        fpsMerged[fpsMerged.length - 1] = {
          ...fpsMerged[fpsMerged.length - 1],
          delayMs: fpsMerged[fpsMerged.length - 1].delayMs + accDelay,
        }
        accDelay = 0
      }
    }
  }

  if (fpsMerged.length <= maxFrames) {
    return fpsMerged
  }

  // Second pass: uniformly bucket into maxFrames preserving total duration
  const result: T[] = []
  for (let b = 0; b < maxFrames; b++) {
    const startIdx = Math.floor((b * fpsMerged.length) / maxFrames)
    const endIdx = Math.floor(((b + 1) * fpsMerged.length) / maxFrames)
    let bucketDelay = 0
    for (let k = startIdx; k < Math.max(startIdx + 1, endIdx); k++) {
      bucketDelay += fpsMerged[k].delayMs
    }
    result.push({
      ...fpsMerged[startIdx],
      delayMs: bucketDelay,
    })
  }

  return result
}

function resizeRgbaNearest(
  src: Uint8ClampedArray,
  srcW: number,
  srcH: number,
  dstW: number,
  dstH: number,
): Uint8ClampedArray {
  if (srcW === dstW && srcH === dstH) {
    return new Uint8ClampedArray(src)
  }
  const out = new Uint8ClampedArray(dstW * dstH * 4)
  for (let y = 0; y < dstH; y++) {
    const sy = Math.min(srcH - 1, Math.floor((y * srcH) / dstH))
    for (let x = 0; x < dstW; x++) {
      const sx = Math.min(srcW - 1, Math.floor((x * srcW) / dstW))
      const si = (sy * srcW + sx) * 4
      const di = (y * dstW + x) * 4
      out[di] = src[si]
      out[di + 1] = src[si + 1]
      out[di + 2] = src[si + 2]
      out[di + 3] = src[si + 3]
    }
  }
  return out
}

function rgbaToPreviewDataUrl(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
): string | undefined {
  if (typeof document === 'undefined') return undefined
  try {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')
    if (!ctx || typeof ImageData === 'undefined') return undefined
    const imgData = new ImageData(new Uint8ClampedArray(rgba), width, height)
    ctx.putImageData(imgData, 0, 0)
    return canvas.toDataURL('image/png')
  } catch {
    return undefined
  }
}

export function decodeGifArrayBuffer(
  buffer: ArrayBuffer,
  options: { maxWidth?: number; maxFrames?: number } = {},
): DecodedGifResult {
  const maxSide = options.maxWidth ?? GIF_MAX_WIDTH
  const maxFrames = options.maxFrames ?? GIF_MAX_FRAMES

  const parsed = parseGIF(buffer)
  const rawFrames = decompressFrames(parsed, true)
  const fullW = parsed.lsd.width || rawFrames[0]?.dims.width || GIF_MAX_WIDTH
  const fullH = parsed.lsd.height || rawFrames[0]?.dims.height || GIF_MAX_WIDTH

  if (rawFrames.length === 0) {
    throw new Error('GIF contains no decodable frames')
  }

  const longestSide = Math.max(1, fullW, fullH)
  const scale = longestSide > maxSide ? maxSide / longestSide : 1
  const targetW = Math.max(1, Math.round(fullW * scale))
  const targetH = Math.max(1, Math.round(fullH * scale))

  const composite = new Uint8ClampedArray(fullW * fullH * 4)
  const compositedFrames: GifFrameData[] = []

  for (const frame of rawFrames) {
    const { left, top, width: fw, height: fh } = frame.dims
    const snapshotBefore =
      frame.disposalType === 3 ? new Uint8ClampedArray(composite) : null

    // Blit patch with alpha transparency over current composite buffer
    for (let py = 0; py < fh; py++) {
      const cy = top + py
      if (cy < 0 || cy >= fullH) continue
      for (let px = 0; px < fw; px++) {
        const cx = left + px
        if (cx < 0 || cx >= fullW) continue
        const si = (py * fw + px) * 4
        const alpha = frame.patch[si + 3]
        if (alpha === 0) continue
        const di = (cy * fullW + cx) * 4
        composite[di] = frame.patch[si]
        composite[di + 1] = frame.patch[si + 1]
        composite[di + 2] = frame.patch[si + 2]
        composite[di + 3] = alpha
      }
    }

    const scaledPatch = resizeRgbaNearest(composite, fullW, fullH, targetW, targetH)
    compositedFrames.push({
      patch: scaledPatch,
      width: targetW,
      height: targetH,
      delayMs: normalizeFrameDelay(frame.delay),
    })

    // Apply disposal method for subsequent frame
    if (frame.disposalType === 2) {
      for (let py = 0; py < fh; py++) {
        const cy = top + py
        if (cy < 0 || cy >= fullH) continue
        for (let px = 0; px < fw; px++) {
          const cx = left + px
          if (cx < 0 || cx >= fullW) continue
          const di = (cy * fullW + cx) * 4
          composite[di] = 0
          composite[di + 1] = 0
          composite[di + 2] = 0
          composite[di + 3] = 0
        }
      }
    } else if (frame.disposalType === 3 && snapshotBefore) {
      composite.set(snapshotBefore)
    }
  }

  const downsampled = downsampleFrames(compositedFrames, maxFrames, GIF_MIN_FRAME_DELAY_MS)
  const withPreviews = downsampled.map((frame) => ({
    ...frame,
    previewUrl: rgbaToPreviewDataUrl(frame.patch, frame.width, frame.height),
  }))

  return {
    width: targetW,
    height: targetH,
    frames: withPreviews,
  }
}

export function computeGifTargetSize(
  srcW: number,
  srcH: number,
  maxSide: number,
  minLongestSide = 160,
): { targetW: number; targetH: number } {
  const safeW = Math.max(1, srcW)
  const safeH = Math.max(1, srcH)
  const longest = Math.max(safeW, safeH)
  const desiredLongest = Math.min(maxSide, Math.max(minLongestSide, longest))
  const scale = desiredLongest / longest
  return {
    targetW: Math.max(1, Math.round(safeW * scale)),
    targetH: Math.max(1, Math.round(safeH * scale)),
  }
}

async function encodeFramesToGif(
  state: StudioDocumentState,
  frames: GifFrameData[],
  targetWidth: number,
  targetHeight: number,
  maxSidePx: number,
  maxColors: number,
  onProgress?: (progressPct: number) => void,
): Promise<{ bytes: Uint8Array; width: number; height: number }> {
  const gif = GIFEncoder()
  const frameCanvas = document.createElement('canvas')
  frameCanvas.width = frames[0].width
  frameCanvas.height = frames[0].height
  const frameCtx = frameCanvas.getContext('2d')
  if (!frameCtx) {
    throw new Error('Could not initialize frame canvas context')
  }

  let actualWidth = targetWidth
  let actualHeight = targetHeight

  for (let i = 0; i < frames.length; i++) {
    const frame = frames[i]
    if (frameCanvas.width !== frame.width || frameCanvas.height !== frame.height) {
      frameCanvas.width = frame.width
      frameCanvas.height = frame.height
    }

    const imgData =
      typeof ImageData !== 'undefined'
        ? new ImageData(new Uint8ClampedArray(frame.patch), frame.width, frame.height)
        : ({
            data: frame.patch,
            width: frame.width,
            height: frame.height,
          } as unknown as ImageData)
    frameCtx.putImageData(imgData, 0, 0)

    const composed = renderCompositionToCanvas(state, frameCanvas, {
      targetWidth,
      targetHeight,
      maxSidePx,
    })
    actualWidth = composed.width
    actualHeight = composed.height
    const cctx = composed.getContext('2d', { willReadFrequently: true })
    if (!cctx) {
      throw new Error('Could not read composed frame canvas')
    }

    const composedData = cctx.getImageData(0, 0, composed.width, composed.height)
    const palette = quantize(composedData.data, maxColors, {
      format: 'rgba4444',
      oneBitAlpha: true,
      clearAlpha: true,
      clearAlphaThreshold: 0,
      clearAlphaColor: 0,
    })
    const index = applyPalette(composedData.data, palette, 'rgba4444')
    const transparentIndex = palette.findIndex((color) => color[3] === 0)

    gif.writeFrame(index, composed.width, composed.height, {
      palette,
      delay: frame.delayMs,
      repeat: 0,
      dispose: 2,
      transparent: transparentIndex >= 0,
      transparentIndex,
    })

    if (onProgress) {
      onProgress(Math.round(((i + 1) / frames.length) * 100))
    }

    if ((i + 1) % 3 === 0) {
      await new Promise<void>((resolve) => setTimeout(resolve, 0))
    }
  }

  gif.finish()
  return {
    bytes: gif.bytesView(),
    width: actualWidth,
    height: actualHeight,
  }
}

export async function exportStudioAnimatedGIF(
  state: StudioDocumentState,
  onProgress?: (progressPct: number) => void,
): Promise<StudioExportResult> {
  if (state.media.kind !== 'gif' || state.media.frames.length === 0) {
    throw new Error('Animated GIF export requires multi-frame GIF media')
  }

  await ensureBubbleFontsLoaded(state)

  const frames = state.media.frames
  const srcW = state.media.width || frames[0].width || GIF_MAX_WIDTH
  const srcH = state.media.height || frames[0].height || GIF_MAX_WIDTH

  let maxSide = GIF_MAX_WIDTH
  let { targetW, targetH } = computeGifTargetSize(srcW, srcH, maxSide)
  let encoded = await encodeFramesToGif(state, frames, targetW, targetH, maxSide, 256, onProgress)

  if (encoded.bytes.byteLength > GIF_SAFE_MAX_BYTES) {
    maxSide = Math.min(360, maxSide)
    ;({ targetW, targetH } = computeGifTargetSize(srcW, srcH, maxSide))
    encoded = await encodeFramesToGif(state, frames, targetW, targetH, maxSide, 128, onProgress)
  }

  const blob = new Blob([Uint8Array.from(encoded.bytes)], { type: 'image/gif' })
  const dataUrl =
    typeof URL.createObjectURL === 'function'
      ? URL.createObjectURL(blob)
      : `data:image/gif;base64,${Buffer.from(encoded.bytes).toString('base64')}`

  return {
    blob,
    dataUrl,
    width: encoded.width,
    height: encoded.height,
    size: blob.size,
    filename: 'speechmeme-discord.gif',
  }
}
