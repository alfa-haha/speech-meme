import {
  DEFAULT_CUTOUT_CONFIG,
  MAX_BUBBLES,
  type BubbleFontId,
  type BubbleItem,
  type BubbleStyleId,
  type CutoutConfig,
  type EditorMode,
  type MediaSource,
  type PagePresetConfig,
  type StrokeWeight,
  type StudioDocumentState,
} from './types'

export const MAX_HISTORY_STEPS = 20

export interface StudioHistoryState {
  past: StudioDocumentState[]
  present: StudioDocumentState
  future: StudioDocumentState[]
}

export type StudioAction =
  | { type: 'SET_MODE'; mode: EditorMode }
  | { type: 'SET_MEDIA'; media: MediaSource; commitHistory?: boolean }
  | { type: 'CLEAR_MEDIA' }
  | { type: 'SET_DEFAULT_BUBBLE_STYLE'; style: BubbleStyleId }
  | { type: 'SELECT_BUBBLE'; id: string | null }
  | { type: 'ADD_BUBBLE'; bubble?: Partial<Omit<BubbleItem, 'id'>> }
  | {
      type: 'UPDATE_BUBBLE'
      id: string
      patch: Partial<Omit<BubbleItem, 'id'>>
      commitHistory?: boolean
    }
  | { type: 'PUSH_HISTORY_SNAPSHOT'; snapshot: StudioDocumentState }
  | { type: 'DELETE_BUBBLE'; id: string }
  | { type: 'DUPLICATE_BUBBLE'; id: string }
  | { type: 'FLIP_BUBBLE_HORIZONTAL'; id: string }
  | { type: 'REORDER_BUBBLE'; id: string; direction: 'front' | 'back' }
  | { type: 'UPDATE_CUTOUT'; patch: Partial<CutoutConfig> }
  | { type: 'TOGGLE_DISCORD_PREVIEW'; enabled?: boolean }
  | { type: 'INIT_PRESET'; preset: PagePresetConfig }
  | { type: 'SET_GIF_PLAYING'; playing: boolean }
  | { type: 'SET_GIF_FRAME_INDEX'; index: number }
  | { type: 'UNDO' }
  | { type: 'REDO' }

let idCounter = 0

export function createBubbleId(): string {
  idCounter += 1
  return `bubble-${Date.now().toString(36)}-${idCounter}`
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v))
}

function pushHistory(
  state: StudioHistoryState,
  nextPresent: StudioDocumentState,
  snapshotOverride?: StudioDocumentState,
): StudioHistoryState {
  const entry = snapshotOverride ?? state.present
  const nextPast = [...state.past, entry].slice(-MAX_HISTORY_STEPS)
  return {
    past: nextPast,
    present: nextPresent,
    future: [],
  }
}

function createStarterBubble(style: BubbleStyleId): BubbleItem {
  const font: BubbleFontId =
    style === 'manga'
      ? 'manga'
      : style === 'chat-blue'
        ? 'clean'
        : style === 'pixel' || style === 'classic' || style === 'shout'
          ? 'meme'
          : 'comic'

  const isChatBlue = style === 'chat-blue'
  const strokeWidth: StrokeWeight =
    style === 'manga' ? 6 : style === 'chat-blue' || style === 'whisper' ? 2 : 4

  return {
    id: createBubbleId(),
    style,
    text: 'Your text here!',
    x: 50,
    y: 22,
    width: 48,
    height: 22,
    tailTip: { x: 44, y: 47 },
    showTail: style !== 'caption',
    font,
    fontSize: 28,
    bgColor: isChatBlue ? '#2563EB' : '#FFFFFF',
    textColor: isChatBlue ? '#FFFFFF' : '#111827',
    borderColor: isChatBlue ? '#1E40AF' : '#111827',
    strokeWidth,
    opacity: 1,
    flipX: false,
  }
}

export function buildDocumentFromPreset(preset: PagePresetConfig): StudioDocumentState {
  const defaultBubbleStyle =
    preset.defaultBubbleStyle ?? preset.highlightedStyles[0] ?? 'classic'

  let media: MediaSource
  let shouldLoadInitialBubbles = false

  if (preset.defaultBgImage) {
    const isSquareExample =
      preset.defaultBgImage.includes('/examples/editor/') ||
      preset.defaultBgImage.endsWith('.gif')
    media = {
      kind: 'image',
      src: preset.defaultBgImage,
      width: 800,
      height: isSquareExample ? 800 : 600,
    }
    shouldLoadInitialBubbles = true
  } else if (preset.defaultMediaKind === 'transparent') {
    media = { kind: 'transparent', width: 800, height: 600 }
    shouldLoadInitialBubbles = true
  } else {
    media = { kind: 'empty', width: 800, height: 600 }
    shouldLoadInitialBubbles = false
  }

  const bubbles: BubbleItem[] = shouldLoadInitialBubbles
    ? preset.initialBubbles.slice(0, MAX_BUBBLES).map((item, idx) => ({
        ...item,
        id: `preset-${preset.slug}-${idx + 1}`,
      }))
    : []

  return {
    mode: preset.defaultMode,
    media,
    bubbles,
    selectedBubbleId: bubbles[0]?.id ?? null,
    cutout: {
      ...DEFAULT_CUTOUT_CONFIG,
      ...(preset.initialCutout ?? {}),
    },
    discordPreview: preset.defaultMode === 'discord-cutout',
    defaultBubbleStyle,
  }
}

export function createInitialStudioState(preset: PagePresetConfig): StudioHistoryState {
  return {
    past: [],
    present: buildDocumentFromPreset(preset),
    future: [],
  }
}

export function studioReducer(
  state: StudioHistoryState,
  action: StudioAction,
): StudioHistoryState {
  const { present } = state

  switch (action.type) {
    case 'SET_MODE': {
      if (present.mode === action.mode) return state
      const shouldSeedStarter =
        action.mode === 'free-bubbles' &&
        present.media.kind !== 'empty' &&
        present.bubbles.length === 0
      const seededBubble = shouldSeedStarter
        ? createStarterBubble(present.defaultBubbleStyle)
        : null
      return pushHistory(state, {
        ...present,
        mode: action.mode,
        bubbles: seededBubble ? [seededBubble] : present.bubbles,
        selectedBubbleId: seededBubble ? seededBubble.id : present.selectedBubbleId,
      })
    }

    case 'SET_MEDIA': {
      const wasEmpty = present.media.kind === 'empty'
      const isEnteringStage = action.media.kind !== 'empty'

      let nextBubbles = present.bubbles
      let nextSelectedBubbleId = present.selectedBubbleId
      let nextMedia = action.media

      if (!isEnteringStage) {
        nextMedia = { kind: 'empty', width: 800, height: 600 }
        nextBubbles = []
        nextSelectedBubbleId = null
      } else if (wasEmpty) {
        if (present.mode === 'free-bubbles' && present.bubbles.length === 0) {
          const starter = createStarterBubble(present.defaultBubbleStyle)
          nextBubbles = [starter]
          nextSelectedBubbleId = starter.id
        } else if (present.mode === 'discord-cutout') {
          nextBubbles = []
          nextSelectedBubbleId = null
        }
      }

      const nextPresent: StudioDocumentState = {
        ...present,
        media: nextMedia,
        bubbles: nextBubbles,
        selectedBubbleId: nextSelectedBubbleId,
      }
      if (action.commitHistory === false) {
        return {
          ...state,
          present: nextPresent,
        }
      }
      return pushHistory(state, nextPresent)
    }

    case 'CLEAR_MEDIA': {
      if (
        present.media.kind === 'empty' &&
        present.bubbles.length === 0 &&
        present.selectedBubbleId === null
      ) {
        return state
      }
      return pushHistory(state, {
        ...present,
        media: { kind: 'empty', width: 800, height: 600 },
        bubbles: [],
        selectedBubbleId: null,
      })
    }

    case 'SET_DEFAULT_BUBBLE_STYLE': {
      if (present.defaultBubbleStyle === action.style) return state
      return {
        ...state,
        present: {
          ...present,
          defaultBubbleStyle: action.style,
        },
      }
    }

    case 'SELECT_BUBBLE': {
      if (present.selectedBubbleId === action.id) return state
      return {
        ...state,
        present: {
          ...present,
          selectedBubbleId: action.id,
        },
      }
    }

    case 'ADD_BUBBLE': {
      if (present.mode !== 'free-bubbles' || present.bubbles.length >= MAX_BUBBLES) {
        return state
      }

      const count = present.bubbles.length
      const offsetX = clamp(32 + count * 12, 18, 76)
      const offsetY = clamp(24 + count * 12, 16, 74)
      const newBubble: BubbleItem = {
        id: createBubbleId(),
        style: action.bubble?.style ?? 'classic',
        text: action.bubble?.text ?? 'Double-click to type...',
        x: action.bubble?.x ?? offsetX,
        y: action.bubble?.y ?? offsetY,
        width: action.bubble?.width ?? 42,
        height: action.bubble?.height ?? 22,
        tailTip: action.bubble?.tailTip ?? {
          x: clamp(offsetX - 6, 5, 95),
          y: clamp(offsetY + 24, 5, 95),
        },
        showTail: action.bubble?.showTail ?? (action.bubble?.style !== 'caption'),
        font: action.bubble?.font ?? 'meme',
        fontSize: action.bubble?.fontSize ?? 28,
        bgColor: action.bubble?.bgColor ?? '#FFFFFF',
        textColor: action.bubble?.textColor ?? '#111827',
        borderColor: action.bubble?.borderColor ?? '#111827',
        strokeWidth: action.bubble?.strokeWidth ?? 4,
        opacity: action.bubble?.opacity ?? 1,
        flipX: action.bubble?.flipX ?? false,
      }

      return pushHistory(state, {
        ...present,
        bubbles: [...present.bubbles, newBubble],
        selectedBubbleId: newBubble.id,
      })
    }

    case 'UPDATE_BUBBLE': {
      const targetIndex = present.bubbles.findIndex((b) => b.id === action.id)
      if (targetIndex === -1) return state

      const nextBubbles = present.bubbles.map((b) =>
        b.id === action.id ? { ...b, ...action.patch } : b,
      )
      const nextPresent: StudioDocumentState = {
        ...present,
        bubbles: nextBubbles,
      }

      if (action.commitHistory === false) {
        return {
          ...state,
          present: nextPresent,
        }
      }

      return pushHistory(state, nextPresent)
    }

    case 'PUSH_HISTORY_SNAPSHOT': {
      const nextPast = [...state.past, action.snapshot].slice(-MAX_HISTORY_STEPS)
      return {
        ...state,
        past: nextPast,
        future: [],
      }
    }

    case 'DELETE_BUBBLE': {
      const nextBubbles = present.bubbles.filter((b) => b.id !== action.id)
      if (nextBubbles.length === present.bubbles.length) return state

      const nextSelected =
        present.selectedBubbleId === action.id
          ? nextBubbles[nextBubbles.length - 1]?.id ?? null
          : present.selectedBubbleId

      return pushHistory(state, {
        ...present,
        bubbles: nextBubbles,
        selectedBubbleId: nextSelected,
      })
    }

    case 'DUPLICATE_BUBBLE': {
      if (present.bubbles.length >= MAX_BUBBLES) return state
      const source = present.bubbles.find((b) => b.id === action.id)
      if (!source) return state

      const copy: BubbleItem = {
        ...source,
        id: createBubbleId(),
        x: clamp(source.x + 6, 10, 90),
        y: clamp(source.y + 6, 10, 90),
        tailTip: {
          x: clamp(source.tailTip.x + 6, -5, 105),
          y: clamp(source.tailTip.y + 6, -5, 105),
        },
      }

      return pushHistory(state, {
        ...present,
        bubbles: [...present.bubbles, copy],
        selectedBubbleId: copy.id,
      })
    }

    case 'FLIP_BUBBLE_HORIZONTAL': {
      const target = present.bubbles.find((b) => b.id === action.id)
      if (!target) return state

      const mirroredTipX = clamp(2 * target.x - target.tailTip.x, -10, 110)
      return pushHistory(state, {
        ...present,
        bubbles: present.bubbles.map((b) =>
          b.id === action.id
            ? {
                ...b,
                flipX: !b.flipX,
                tailTip: {
                  ...b.tailTip,
                  x: mirroredTipX,
                },
              }
            : b,
        ),
      })
    }

    case 'REORDER_BUBBLE': {
      const idx = present.bubbles.findIndex((b) => b.id === action.id)
      if (idx === -1) return state

      const next = [...present.bubbles]
      const [item] = next.splice(idx, 1)
      if (action.direction === 'front') {
        next.push(item)
      } else {
        next.unshift(item)
      }

      return pushHistory(state, {
        ...present,
        bubbles: next,
      })
    }

    case 'UPDATE_CUTOUT': {
      return pushHistory(state, {
        ...present,
        cutout: {
          ...present.cutout,
          ...action.patch,
        },
      })
    }

    case 'TOGGLE_DISCORD_PREVIEW': {
      const nextValue =
        action.enabled !== undefined ? action.enabled : !present.discordPreview
      return {
        ...state,
        present: {
          ...present,
          discordPreview: nextValue,
        },
      }
    }

    case 'INIT_PRESET': {
      return createInitialStudioState(action.preset)
    }

    case 'SET_GIF_PLAYING': {
      if (present.media.kind !== 'gif') return state
      return {
        ...state,
        present: {
          ...present,
          media: {
            ...present.media,
            playing: action.playing,
          },
        },
      }
    }

    case 'SET_GIF_FRAME_INDEX': {
      if (present.media.kind !== 'gif') return state
      const total = present.media.frames.length
      if (total === 0) return state
      const safeIndex = ((action.index % total) + total) % total
      return {
        ...state,
        present: {
          ...present,
          media: {
            ...present.media,
            currentFrameIndex: safeIndex,
          },
        },
      }
    }

    case 'UNDO': {
      if (state.past.length === 0) return state
      const previous = state.past[state.past.length - 1]
      const nextPast = state.past.slice(0, -1)
      return {
        past: nextPast,
        present: previous,
        future: [present, ...state.future].slice(0, MAX_HISTORY_STEPS),
      }
    }

    case 'REDO': {
      if (state.future.length === 0) return state
      const next = state.future[0]
      const nextFuture = state.future.slice(1)
      return {
        past: [...state.past, present].slice(-MAX_HISTORY_STEPS),
        present: next,
        future: nextFuture,
      }
    }

    default:
      return state
  }
}
