export type EditorMode = 'free-bubbles' | 'discord-cutout'

export type BubbleStyleId =
  | 'classic'
  | 'thought'
  | 'shout'
  | 'manga'
  | 'whisper'
  | 'chat-blue'
  | 'pixel'
  | 'caption'

export type BubbleFontId = 'meme' | 'comic' | 'manga' | 'clean' | 'pixel'
export type StrokeWeight = 0 | 2 | 4 | 6

export const MAX_BUBBLES = 4

export interface BubbleItem {
  id: string
  style: BubbleStyleId
  text: string
  /** 气泡框中心点相对画布百分比 (0-100) */
  x: number
  y: number
  /** 气泡框宽高相对画布百分比 (10-95) */
  width: number
  height: number
  /** 尾巴尖端相对画布百分比坐标 (支持 360° 自由拖拽) */
  tailTip: { x: number; y: number }
  /** 是否显示尾巴（caption 默认 false） */
  showTail: boolean
  font: BubbleFontId
  /** 基于 800px 基准画布宽度的字号 px */
  fontSize: number
  bgColor: string
  textColor: string
  borderColor: string
  strokeWidth: StrokeWeight
  opacity: number
  flipX?: boolean
}

export type CutoutShape = 'rounded' | 'boxy'
export type CutoutPosition = 'top' | 'bottom' | 'both'
export type CutoutTailAlign = 'left' | 'center' | 'right'
export type CutoutRenderStyle = 'cutout' | 'classic'
export type CutoutDepth = 'slim' | 'normal' | 'big'

export interface CutoutConfig {
  renderStyle: CutoutRenderStyle
  shape: CutoutShape
  position: CutoutPosition
  tailAlign: CutoutTailAlign
  depth: CutoutDepth
}

export interface GifFrameData {
  patch: Uint8ClampedArray
  width: number
  height: number
  delayMs: number
  previewUrl?: string
}

export type MediaSource =
  | { kind: 'empty'; width: number; height: number }
  | { kind: 'transparent'; width: number; height: number }
  | { kind: 'image'; src: string; width: number; height: number; fileName?: string }
  | {
      kind: 'gif'
      src: string
      width: number
      height: number
      frames: GifFrameData[]
      playing: boolean
      currentFrameIndex: number
      fileName?: string
    }

export interface StudioDocumentState {
  mode: EditorMode
  media: MediaSource
  bubbles: BubbleItem[]
  selectedBubbleId: string | null
  cutout: CutoutConfig
  discordPreview: boolean
  /** 页面预设默认气泡风格，用于在 free-bubbles 下从 empty 首次传图/切空底时生成干净首气泡 */
  defaultBubbleStyle: BubbleStyleId
}

export interface PagePresetConfig {
  slug: string
  defaultMode: EditorMode
  /** 当 defaultBgImage 为 null 时决定初始进入 Dropzone ('empty') 还是透明贴纸画布 ('transparent') */
  defaultMediaKind?: 'empty' | 'transparent' | 'image'
  defaultBgImage: string | null
  /** 未传图预设在 free-bubbles 下首次生成气泡时采用的主打风格（默认 'classic'） */
  defaultBubbleStyle?: BubbleStyleId
  initialBubbles: Omit<BubbleItem, 'id'>[]
  initialCutout?: Partial<CutoutConfig>
  highlightedStyles: BubbleStyleId[]
  primaryExport: 'png' | 'gif'
}

export interface BubbleStyleMeta {
  id: BubbleStyleId
  label: string
  shortLabel: string
  defaultShowTail: boolean
}

export const BUBBLE_STYLES: BubbleStyleMeta[] = [
  { id: 'classic', label: 'Classic', shortLabel: 'Clas.', defaultShowTail: true },
  { id: 'thought', label: 'Thought', shortLabel: 'Thgt.', defaultShowTail: true },
  { id: 'shout', label: 'Shout', shortLabel: 'Shout', defaultShowTail: true },
  { id: 'manga', label: 'Manga', shortLabel: 'Manga', defaultShowTail: true },
  { id: 'whisper', label: 'Whisper', shortLabel: 'Whisp', defaultShowTail: true },
  { id: 'chat-blue', label: 'Chat', shortLabel: 'Chat', defaultShowTail: true },
  { id: 'pixel', label: 'Pixel', shortLabel: 'Pixel', defaultShowTail: true },
  { id: 'caption', label: 'Caption', shortLabel: 'Capt.', defaultShowTail: false },
]

export interface BubbleThemeOption {
  id: string
  label: string
  bgColor: string
  textColor: string
  borderColor: string
  swatchClass: string
}

export const BUBBLE_THEMES: BubbleThemeOption[] = [
  {
    id: 'classic-white',
    label: 'White',
    bgColor: '#FFFFFF',
    textColor: '#111827',
    borderColor: '#111827',
    swatchClass: 'bg-white border-gray-400',
  },
  {
    id: 'dark-mode',
    label: 'Dark',
    bgColor: '#18181B',
    textColor: '#F9FAFB',
    borderColor: '#F9FAFB',
    swatchClass: 'bg-zinc-900 border-white/60',
  },
  {
    id: 'meme-yellow',
    label: 'Yellow',
    bgColor: '#FEF08A',
    textColor: '#111827',
    borderColor: '#111827',
    swatchClass: 'bg-yellow-200 border-yellow-500',
  },
  {
    id: 'chat-blue',
    label: 'Chat Blue',
    bgColor: '#007AFF',
    textColor: '#FFFFFF',
    borderColor: '#005EC4',
    swatchClass: 'bg-[#007AFF] border-white/70',
  },
  {
    id: 'transparent-tint',
    label: 'Clear',
    bgColor: 'rgba(255, 255, 255, 0.85)',
    textColor: '#111827',
    borderColor: '#111827',
    swatchClass: 'bg-white/70 border-dashed border-gray-300',
  },
]

export interface BubbleFontMeta {
  label: string
  cssVar: string
  family: string
  canvasFallback: string
  weight: number
  fontSizeScale?: number
}

export const FONT_STACKS: Record<BubbleFontId, BubbleFontMeta> = {
  meme: {
    label: 'Meme',
    cssVar: '--font-meme',
    family: 'var(--font-meme), Impact, "Arial Black", "Helvetica Neue", Arial, sans-serif',
    canvasFallback: 'Impact, "Arial Black", "Helvetica Neue", Arial, sans-serif',
    weight: 400,
  },
  comic: {
    label: 'Comic',
    cssVar: '--font-comic',
    family: 'var(--font-comic), "Comic Sans MS", "Chalkboard SE", cursive, sans-serif',
    canvasFallback: '"Comic Sans MS", "Chalkboard SE", cursive, sans-serif',
    weight: 700,
  },
  manga: {
    label: 'Manga',
    cssVar: '--font-manga',
    family: 'var(--font-manga), Impact, "Arial Narrow", Arial, sans-serif',
    canvasFallback: 'Impact, "Arial Narrow", Arial, sans-serif',
    weight: 400,
  },
  clean: {
    label: 'Clean',
    cssVar: '--font-sans',
    family: 'var(--font-sans), system-ui, -apple-system, sans-serif',
    canvasFallback: 'system-ui, -apple-system, Arial, sans-serif',
    weight: 600,
  },
  pixel: {
    label: 'Pixel',
    cssVar: '--font-pixel',
    family: 'var(--font-pixel), ui-monospace, "Courier New", monospace',
    canvasFallback: 'ui-monospace, "Courier New", monospace',
    weight: 400,
    fontSizeScale: 0.68,
  },
}

export const DEFAULT_CUTOUT_CONFIG: CutoutConfig = {
  renderStyle: 'cutout',
  shape: 'rounded',
  position: 'top',
  tailAlign: 'left',
  depth: 'normal',
}
