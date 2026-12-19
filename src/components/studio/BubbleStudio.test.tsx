import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { PAGE_PRESETS } from '@/lib/presets/pagePresets'
import BubbleStudio from './BubbleStudio'

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}))

vi.mock('@/components/ui/Toast', () => ({
  useToastActions: () => ({
    success: vi.fn(),
    error: vi.fn(),
  }),
}))

vi.mock('@/lib/metrics/events', () => ({
  trackEditorEvent: vi.fn(),
}))

describe('BubbleStudio dual-mode isolation & Dropzone-First', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  afterEach(() => {
    cleanup()
  })

  it('renders home preset in discord-cutout Dropzone state with zero cross-mode or Quick Start controls', () => {
    render(<BubbleStudio preset={PAGE_PRESETS.home} />)

    const cutoutBtn = screen.getByRole('button', { name: /Discord Cutout/i })
    const editableBtn = screen.getByRole('button', { name: /Bubbles & Text/i })
    expect(cutoutBtn).toHaveAttribute('aria-pressed', 'true')
    expect(editableBtn).toHaveAttribute('aria-pressed', 'false')

    expect(screen.getByText('Drop an image or GIF here')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Choose Image or GIF' })).toBeInTheDocument()

    // Hard isolation: none of these appear in empty discord-cutout mode
    expect(screen.queryByRole('button', { name: /Add Bubble/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Undo' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Redo' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Transparent BG/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Discord Frame/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Discord Preview/i })).not.toBeInTheDocument()
    expect(screen.queryByText(/Quick Start/i)).not.toBeInTheDocument()

    // Disabled export guardrails & Discord favorite helper outside button role name
    const exportGifBtn = screen.getByRole('button', { name: 'Export Discord GIF' })
    expect(exportGifBtn).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Download PNG' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Copy PNG' })).toBeDisabled()
    expect(screen.getByText('⭐ GIF format can be favorited on Discord')).toBeInTheDocument()
  })

  it('switches to Bubbles & Text, starts a blank transparent canvas, and hides Discord Frame', () => {
    render(<BubbleStudio preset={PAGE_PRESETS.home} />)

    fireEvent.click(screen.getByRole('button', { name: /Bubbles & Text/i }))
    expect(window.localStorage.getItem('speechmeme-home-mode')).toBe('free-bubbles')

    const startBlankBtn = screen.getByRole('button', {
      name: /Start with a Blank Transparent Canvas/i,
    })
    fireEvent.click(startBlankBtn)

    expect(screen.getByRole('button', { name: /Add Bubble/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Undo' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Redo' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Transparent BG/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Download PNG' })).toBeEnabled()

    // Hard isolation: Discord Frame/Preview removed everywhere
    expect(screen.queryByRole('button', { name: /Discord Frame/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Discord Preview/i })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Share this tool' })).toBeInTheDocument()

    // Switching back to Discord Cutout isolates bubbles controls, keeps Share this tool, and has no Discord Frame
    fireEvent.click(screen.getByRole('button', { name: /Discord Cutout/i }))
    expect(screen.queryByRole('button', { name: /Add Bubble/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Transparent BG/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Discord Frame/i })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Discord Preview/i })).not.toBeInTheDocument()

    const shareToolBtn = screen.getByRole('button', { name: 'Share this tool' })
    fireEvent.click(shareToolBtn)
    expect(screen.getByRole('dialog', { name: 'Share this page' })).toBeInTheDocument()
    expect(screen.getByLabelText('Page link')).toHaveValue('https://speechmeme.org/')
  })

  it('restores saved mode only on home and ignores saved preference on vertical tool pages', () => {
    window.localStorage.setItem('speechmeme-home-mode', 'free-bubbles')

    const { unmount } = render(<BubbleStudio preset={PAGE_PRESETS.home} />)
    expect(screen.getByRole('button', { name: /Bubbles & Text/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    unmount()

    render(<BubbleStudio preset={PAGE_PRESETS['discord-speech-bubble-maker']} />)
    expect(screen.getByRole('button', { name: /Discord Cutout/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('opens thought-bubble-generator in empty Bubbles & Text mode with pre-selectable styles', () => {
    render(<BubbleStudio preset={PAGE_PRESETS['thought-bubble-generator']} />)

    expect(screen.getByRole('button', { name: /Bubbles & Text/i })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByText('Drop an image or GIF here')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Discord Frame/i })).not.toBeInTheDocument()
    expect(screen.getAllByText('Pre-select').length).toBeGreaterThan(0)

    // Selecting a style while empty stays on Dropzone
    fireEvent.click(screen.getAllByTitle('Manga')[0])
    expect(screen.getByText('Drop an image or GIF here')).toBeInTheDocument()
  })

  it('opens transparent-speech-bubble-png directly on an editable transparent canvas', () => {
    render(<BubbleStudio preset={PAGE_PRESETS['transparent-speech-bubble-png']} />)

    expect(screen.queryByText('Drop an image or GIF here')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Add Bubble/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Transparent BG/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Download PNG' })).toBeEnabled()
  })
})
