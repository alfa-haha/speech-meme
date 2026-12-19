import { describe, expect, it } from 'vitest'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import {
  createInitialStudioState,
  MAX_HISTORY_STEPS,
  studioReducer,
} from './reducer'
import { MAX_BUBBLES, type PagePresetConfig } from './types'

const samplePreset: PagePresetConfig = {
  slug: 'test-preset',
  defaultMode: 'free-bubbles',
  defaultBgImage: '/examples/editor/discord_surprised_cat_bg.webp',
  initialBubbles: [
    {
      style: 'classic',
      text: 'WHAT?!',
      x: 50,
      y: 25,
      width: 44,
      height: 22,
      tailTip: { x: 40, y: 55 },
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
  highlightedStyles: ['classic', 'thought'],
  primaryExport: 'png',
}

describe('studioReducer', () => {
  it('preserves media and bubbles when switching between free-bubbles and discord-cutout', () => {
    let state = createInitialStudioState(samplePreset)
    state = studioReducer(state, {
      type: 'SET_MEDIA',
      media: {
        kind: 'image',
        src: 'data:image/png;base64,abc',
        width: 1024,
        height: 768,
        fileName: 'cat.png',
      },
    })

    state = studioReducer(state, { type: 'SET_MODE', mode: 'discord-cutout' })
    expect(state.present.mode).toBe('discord-cutout')
    expect(state.present.media.kind).toBe('image')
    if (state.present.media.kind === 'image') {
      expect(state.present.media.fileName).toBe('cat.png')
    }
    expect(state.present.bubbles).toHaveLength(1)

    state = studioReducer(state, { type: 'SET_MODE', mode: 'free-bubbles' })
    expect(state.present.mode).toBe('free-bubbles')
    expect(state.present.bubbles[0].text).toBe('WHAT?!')
  })

  it('enforces maximum of 4 bubbles for add and duplicate', () => {
    let state = createInitialStudioState(samplePreset)
    state = studioReducer(state, { type: 'ADD_BUBBLE' })
    state = studioReducer(state, { type: 'ADD_BUBBLE' })
    state = studioReducer(state, { type: 'ADD_BUBBLE' })
    expect(state.present.bubbles).toHaveLength(MAX_BUBBLES)

    // Attempt 5th bubble via ADD_BUBBLE and DUPLICATE_BUBBLE
    const blockedAdd = studioReducer(state, { type: 'ADD_BUBBLE' })
    expect(blockedAdd.present.bubbles).toHaveLength(MAX_BUBBLES)

    const blockedDup = studioReducer(state, {
      type: 'DUPLICATE_BUBBLE',
      id: state.present.bubbles[0].id,
    })
    expect(blockedDup.present.bubbles).toHaveLength(MAX_BUBBLES)
  })

  it('mirrors tailTip.x around bubble center on horizontal flip', () => {
    let state = createInitialStudioState(samplePreset)
    const id = state.present.bubbles[0].id
    state = studioReducer(state, { type: 'FLIP_BUBBLE_HORIZONTAL', id })
    expect(state.present.bubbles[0].tailTip.x).toBe(60)
    expect(state.present.bubbles[0].flipX).toBe(true)
  })

  it('supports undo/redo capped at MAX_HISTORY_STEPS (20)', () => {
    let state = createInitialStudioState(samplePreset)
    const id = state.present.bubbles[0].id

    for (let i = 1; i <= 25; i++) {
      state = studioReducer(state, {
        type: 'UPDATE_BUBBLE',
        id,
        patch: { text: `Line ${i}` },
      })
    }

    expect(state.past).toHaveLength(MAX_HISTORY_STEPS)
    expect(state.present.bubbles[0].text).toBe('Line 25')

    state = studioReducer(state, { type: 'UNDO' })
    expect(state.present.bubbles[0].text).toBe('Line 24')

    state = studioReducer(state, { type: 'REDO' })
    expect(state.present.bubbles[0].text).toBe('Line 25')
  })

  it('updates without pushing history when commitHistory is false', () => {
    let state = createInitialStudioState(samplePreset)
    const id = state.present.bubbles[0].id
    state = studioReducer(state, {
      type: 'UPDATE_BUBBLE',
      id,
      patch: { x: 65, y: 35 },
      commitHistory: false,
    })

    expect(state.past).toHaveLength(0)
    expect(state.present.bubbles[0].x).toBe(65)
  })

  it('initializes regular tool presets as empty Dropzone and keeps transparent-speech-bubble-png open', () => {
    const home = createInitialStudioState(PAGE_PRESETS.home)
    expect(home.present.mode).toBe('discord-cutout')
    expect(home.present.media.kind).toBe('empty')
    expect(home.present.bubbles).toEqual([])
    expect(home.present.selectedBubbleId).toBeNull()
    expect(home.present.discordPreview).toBe(false)

    const thought = createInitialStudioState(PAGE_PRESETS['thought-bubble-generator'])
    expect(thought.present.mode).toBe('free-bubbles')
    expect(thought.present.media.kind).toBe('empty')
    expect(thought.present.defaultBubbleStyle).toBe('thought')
    expect(thought.present.bubbles).toEqual([])
    expect(thought.present.selectedBubbleId).toBeNull()

    const transparentPng = createInitialStudioState(
      PAGE_PRESETS['transparent-speech-bubble-png'],
    )
    expect(transparentPng.present.mode).toBe('free-bubbles')
    expect(transparentPng.present.media.kind).toBe('transparent')
    expect(transparentPng.present.bubbles).toHaveLength(1)
  })

  it('seeds 1 starter bubble matching defaultBubbleStyle on first media load in free-bubbles mode', () => {
    let thoughtState = createInitialStudioState(PAGE_PRESETS['thought-bubble-generator'])
    thoughtState = studioReducer(thoughtState, {
      type: 'SET_MEDIA',
      media: {
        kind: 'image',
        src: 'data:image/png;base64,img',
        width: 800,
        height: 600,
      },
    })
    expect(thoughtState.present.bubbles).toHaveLength(1)
    expect(thoughtState.present.bubbles[0].style).toBe('thought')
    expect(thoughtState.present.selectedBubbleId).toBe(thoughtState.present.bubbles[0].id)

    let chatState = createInitialStudioState(PAGE_PRESETS['chat-bubble-generator'])
    chatState = studioReducer(chatState, {
      type: 'SET_MEDIA',
      media: { kind: 'transparent', width: 800, height: 600 },
    })
    expect(chatState.present.bubbles).toHaveLength(1)
    expect(chatState.present.bubbles[0].style).toBe('chat-blue')
    expect(chatState.present.bubbles[0].bgColor).toBe('#007AFF')
    expect(chatState.present.bubbles[0].strokeWidth).toBe(0)
    expect(chatState.present.bubbles[0].font).toBe('clean')

    let pixelState = createInitialStudioState(PAGE_PRESETS['pixel-speech-bubble-generator'])
    pixelState = studioReducer(pixelState, {
      type: 'SET_MEDIA',
      media: { kind: 'transparent', width: 800, height: 600 },
    })
    expect(pixelState.present.bubbles[0].style).toBe('pixel')
    expect(pixelState.present.bubbles[0].font).toBe('pixel')

    let gifState = createInitialStudioState(PAGE_PRESETS['speech-bubble-gif-maker'])
    gifState = studioReducer(gifState, {
      type: 'SET_MEDIA',
      media: {
        kind: 'gif',
        src: 'blob:demo',
        width: 320,
        height: 240,
        frames: [{ patch: new Uint8ClampedArray(4), width: 1, height: 1, delayMs: 100 }],
        playing: true,
        currentFrameIndex: 0,
      },
    })
    expect(gifState.present.bubbles).toHaveLength(1)
    expect(gifState.present.bubbles[0].style).toBe('classic')
  })

  it('does not seed free bubbles on first load in discord-cutout, then auto-seeds on switching to free-bubbles', () => {
    let state = createInitialStudioState(PAGE_PRESETS.home)
    state = studioReducer(state, {
      type: 'SET_MEDIA',
      media: {
        kind: 'image',
        src: 'data:image/png;base64,cutout',
        width: 900,
        height: 700,
      },
    })
    expect(state.present.mode).toBe('discord-cutout')
    expect(state.present.bubbles).toHaveLength(0)
    expect(state.present.selectedBubbleId).toBeNull()

    // Guard against ADD_BUBBLE kicking mode out of discord-cutout
    const guardedAdd = studioReducer(state, { type: 'ADD_BUBBLE' })
    expect(guardedAdd.present.mode).toBe('discord-cutout')
    expect(guardedAdd.present.bubbles).toHaveLength(0)

    state = studioReducer(state, { type: 'SET_MODE', mode: 'free-bubbles' })
    expect(state.present.mode).toBe('free-bubbles')
    expect(state.present.bubbles).toHaveLength(1)
    expect(state.present.bubbles[0].style).toBe('classic')
    expect(state.present.selectedBubbleId).toBe(state.present.bubbles[0].id)
  })

  it('preserves existing bubbles and cutout config when swapping non-empty media', () => {
    let state = createInitialStudioState(PAGE_PRESETS.home)
    state = studioReducer(state, {
      type: 'UPDATE_CUTOUT',
      patch: { shape: 'boxy', position: 'bottom' },
    })
    state = studioReducer(state, {
      type: 'SET_MEDIA',
      media: { kind: 'image', src: 'data:image/png;base64,first', width: 800, height: 600 },
    })
    state = studioReducer(state, { type: 'SET_MODE', mode: 'free-bubbles' })
    const bubbleId = state.present.bubbles[0].id
    state = studioReducer(state, {
      type: 'UPDATE_BUBBLE',
      id: bubbleId,
      patch: { text: 'KEEP ME' },
    })

    state = studioReducer(state, {
      type: 'SET_MEDIA',
      media: { kind: 'image', src: 'data:image/png;base64,second', width: 1024, height: 768 },
    })
    expect(state.present.media.kind).toBe('image')
    if (state.present.media.kind === 'image') {
      expect(state.present.media.src).toBe('data:image/png;base64,second')
    }
    expect(state.present.bubbles).toHaveLength(1)
    expect(state.present.bubbles[0].text).toBe('KEEP ME')
    expect(state.present.cutout.shape).toBe('boxy')
    expect(state.present.cutout.position).toBe('bottom')
  })

  it('resets media to empty and clears bubbles on CLEAR_MEDIA', () => {
    let state = createInitialStudioState(samplePreset)
    expect(state.present.bubbles).toHaveLength(1)

    state = studioReducer(state, { type: 'CLEAR_MEDIA' })
    expect(state.present.media.kind).toBe('empty')
    expect(state.present.bubbles).toEqual([])
    expect(state.present.selectedBubbleId).toBeNull()
  })

  it('updates defaultBubbleStyle without pushing history or leaving empty state', () => {
    let state = createInitialStudioState(PAGE_PRESETS['speech-bubble-generator'])
    expect(state.present.media.kind).toBe('empty')

    state = studioReducer(state, { type: 'SET_DEFAULT_BUBBLE_STYLE', style: 'manga' })
    expect(state.present.defaultBubbleStyle).toBe('manga')
    expect(state.present.media.kind).toBe('empty')
    expect(state.past).toHaveLength(0)

    state = studioReducer(state, {
      type: 'SET_MEDIA',
      media: { kind: 'transparent', width: 800, height: 600 },
    })
    expect(state.present.bubbles[0].style).toBe('manga')
    expect(state.present.bubbles[0].font).toBe('manga')
    expect(state.present.bubbles[0].strokeWidth).toBe(4)
  })
})
