import {
  DEFAULT_CUTOUT_CONFIG,
  MAX_BUBBLES,
  type BubbleItem,
  type CutoutConfig,
  type EditorMode,
  type MediaSource,
  type PagePresetConfig,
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

export function buildDocumentFromPreset(preset: PagePresetConfig): StudioDocumentState {
  const bubbles: BubbleItem[] = preset.initialBubbles.slice(0, MAX_BUBBLES).map((item, idx) => ({
    ...item,
    id: `preset-${preset.slug}-${idx + 1}`,
  }))

  const isSquareExample =
    Boolean(preset.defaultBgImage?.includes('/examples/editor/')) ||
    Boolean(preset.defaultBgImage?.endsWith('.gif'))

  const media: MediaSource = preset.defaultBgImage
    ? {
        kind: 'image',
        src: preset.defaultBgImage,
        width: 800,
        height: isSquareExample ? 800 : 600,
      }
    : {
        kind: 'transparent',
        width: 800,
        height: 600,
      }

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
      return pushHistory(state, {
        ...present,
        mode: action.mode,
      })
    }

    case 'SET_MEDIA': {
      const nextPresent: StudioDocumentState = {
        ...present,
        media: action.media,
      }
      if (action.commitHistory === false) {
        return {
          ...state,
          present: nextPresent,
        }
      }
      return pushHistory(state, nextPresent)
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
      if (present.bubbles.length >= MAX_BUBBLES) {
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
        mode: 'free-bubbles',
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
