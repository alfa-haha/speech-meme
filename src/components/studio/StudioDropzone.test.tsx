import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { DEFAULT_CUTOUT_CONFIG, type BubbleStyleId } from '@/lib/studio/types'
import StudioDropzone from './StudioDropzone'

describe('StudioDropzone preset vector stage', () => {
  afterEach(cleanup)

  it('renders top, bottom, and both Discord cutout geometries and reacts to shape/style props', () => {
    const noop = vi.fn()
    const { rerender } = render(
      <StudioDropzone
        mode="discord-cutout"
        defaultBubbleStyle="classic"
        cutout={{ ...DEFAULT_CUTOUT_CONFIG, position: 'bottom', tailAlign: 'center' }}
        primaryExport="gif"
        onClickTriggerUpload={noop}
        onFileDrop={noop}
      />,
    )

    let stage = screen.getByTestId('dropzone-vector-stage')
    expect(stage).toHaveAttribute('data-mode', 'discord-cutout')
    expect(stage).toHaveAttribute('data-cutout-position', 'bottom')
    expect(screen.queryByTestId('cutout-top-path')).not.toBeInTheDocument()
    const bottomRounded = screen.getByTestId('cutout-bottom-path').getAttribute('d')
    expect(bottomRounded).toBeTruthy()
    expect(screen.getByText(/bottom · rounded · alpha/i)).toBeInTheDocument()

    // Switch to boxy + classic + both edges
    rerender(
      <StudioDropzone
        mode="discord-cutout"
        defaultBubbleStyle="classic"
        cutout={{
          renderStyle: 'classic',
          shape: 'boxy',
          position: 'both',
          tailAlign: 'right',
          depth: 'big',
        }}
        primaryExport="gif"
        onClickTriggerUpload={noop}
        onFileDrop={noop}
      />,
    )

    stage = screen.getByTestId('dropzone-vector-stage')
    expect(stage).toHaveAttribute('data-cutout-position', 'both')
    expect(stage).toHaveAttribute('data-cutout-shape', 'boxy')
    expect(stage).toHaveAttribute('data-cutout-style', 'classic')
    expect(screen.getByTestId('cutout-top-path')).toBeInTheDocument()
    const bottomBoxy = screen.getByTestId('cutout-bottom-path').getAttribute('d')
    expect(bottomBoxy).not.toBe(bottomRounded)
    expect(screen.getByText(/both · boxy · classic/i)).toBeInTheDocument()
  })

  it('renders distinct vector bubble paths across styles and displays GIF / multi-bubble cues', () => {
    const noop = vi.fn()
    const styles: BubbleStyleId[] = [
      'classic',
      'thought',
      'manga',
      'shout',
      'whisper',
      'chat-blue',
      'pixel',
      'caption',
    ]
    const capturedPaths = new Map<BubbleStyleId, string>()

    const { rerender } = render(
      <StudioDropzone
        mode="free-bubbles"
        defaultBubbleStyle="classic"
        cutout={DEFAULT_CUTOUT_CONFIG}
        primaryExport="png"
        onClickTriggerUpload={noop}
        onFileDrop={noop}
      />,
    )

    for (const styleId of styles) {
      rerender(
        <StudioDropzone
          mode="free-bubbles"
          defaultBubbleStyle={styleId}
          cutout={DEFAULT_CUTOUT_CONFIG}
          primaryExport="png"
          onClickTriggerUpload={noop}
          onFileDrop={noop}
        />,
      )
      const stage = screen.getByTestId('dropzone-vector-stage')
      expect(stage).toHaveAttribute('data-bubble-style', styleId)
      const primaryPath = screen
        .getByTestId('bubble-primary-path')
        .querySelector('path')
      expect(primaryPath).not.toBeNull()
      capturedPaths.set(styleId, primaryPath?.getAttribute('d') ?? '')

      if (styleId === 'thought') {
        expect(
          screen.getByTestId('bubble-primary-path').querySelectorAll('circle').length,
        ).toBeGreaterThanOrEqual(3)
      }
      if (styleId === 'whisper') {
        expect(primaryPath?.getAttribute('stroke-dasharray')).toBeTruthy()
      }
    }

    // Ensure styles produce distinct SVG geometry (whisper shares rounded rect shape with classic, differentiated by dasharray)
    expect(new Set(capturedPaths.values()).size).toBeGreaterThanOrEqual(7)

    // GIF badge on free-bubbles GIF studio
    rerender(
      <StudioDropzone
        mode="free-bubbles"
        defaultBubbleStyle="classic"
        cutout={DEFAULT_CUTOUT_CONFIG}
        primaryExport="gif"
        presetSlug="speech-bubble-gif-maker"
        onClickTriggerUpload={noop}
        onFileDrop={noop}
      />,
    )
    expect(screen.getByText('GIF · Multi-Frame')).toBeInTheDocument()

    // Multi-speaker secondary bubble cue on add-speech-bubble-to-image
    rerender(
      <StudioDropzone
        mode="free-bubbles"
        defaultBubbleStyle="classic"
        cutout={DEFAULT_CUTOUT_CONFIG}
        primaryExport="png"
        presetSlug="add-speech-bubble-to-image"
        onClickTriggerUpload={noop}
        onFileDrop={noop}
      />,
    )
    expect(screen.getByTestId('bubble-secondary-path')).toBeInTheDocument()

    // Still triggers upload and blank canvas callbacks cleanly
    const onStartBlank = vi.fn()
    rerender(
      <StudioDropzone
        mode="free-bubbles"
        defaultBubbleStyle="pixel"
        cutout={DEFAULT_CUTOUT_CONFIG}
        primaryExport="png"
        onClickTriggerUpload={noop}
        onFileDrop={noop}
        onStartBlankCanvas={onStartBlank}
      />,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Choose Image or GIF' }))
    expect(noop).toHaveBeenCalledTimes(1)
    fireEvent.click(
      screen.getByRole('button', { name: /Start with a Blank Transparent Canvas/i }),
    )
    expect(onStartBlank).toHaveBeenCalledTimes(1)
  })
})
