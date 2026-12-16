import { describe, expect, it } from 'vitest'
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
})
