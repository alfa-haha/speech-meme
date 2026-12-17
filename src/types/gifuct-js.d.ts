declare module 'gifuct-js' {
  export interface ParsedGifFrame {
    dims: {
      width: number
      height: number
      top: number
      left: number
    }
    delay: number
    disposalType: number
    transparentIndex?: number
    patch: Uint8ClampedArray
    pixels: number[]
    colorTable?: number[][]
  }

  export interface ParsedGif {
    lsd: {
      width: number
      height: number
    }
  }

  export function parseGIF(arrayBuffer: ArrayBuffer): ParsedGif
  export function decompressFrames(gif: ParsedGif, buildImagePatch?: boolean): ParsedGifFrame[]
}
