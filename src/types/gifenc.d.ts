declare module 'gifenc' {
  export type GIFPalette = number[][]

  export interface GIFEncoderInstance {
    finish(): void
    bytesView(): Uint8Array
    writeFrame(
      index: Uint8Array,
      width: number,
      height: number,
      options?: {
        transparent?: boolean
        transparentIndex?: number
        delay?: number
        palette?: GIFPalette | null
        repeat?: number
        colorDepth?: number
        dispose?: number
      }
    ): void
  }

  export function GIFEncoder(options?: { initialCapacity?: number; auto?: boolean }): GIFEncoderInstance
  export function quantize(
    rgba: Uint8Array | Uint8ClampedArray,
    maxColors: number,
    options?: {
      format?: 'rgb565' | 'rgb444' | 'rgba4444'
      clearAlpha?: boolean
      clearAlphaColor?: number
      clearAlphaThreshold?: number
      oneBitAlpha?: boolean | number
      useSqrt?: boolean
    }
  ): GIFPalette
  export function applyPalette(
    rgba: Uint8Array | Uint8ClampedArray,
    palette: GIFPalette,
    format?: 'rgb565' | 'rgb444' | 'rgba4444'
  ): Uint8Array
}
