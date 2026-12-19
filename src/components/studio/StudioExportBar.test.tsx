import { act, fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import StudioExportBar from './StudioExportBar'
import type { StudioDocumentState } from '@/lib/studio/types'

const {
  exportPNGMock,
  exportGIFMock,
  downloadExportResultMock,
  copyBlobMock,
  successMock,
  errorMock,
  trackEditorEventMock,
} = vi.hoisted(() => ({
  exportPNGMock: vi.fn(),
  exportGIFMock: vi.fn(),
  downloadExportResultMock: vi.fn(),
  copyBlobMock: vi.fn(),
  successMock: vi.fn(),
  errorMock: vi.fn(),
  trackEditorEventMock: vi.fn(),
}))

vi.mock('@/components/ui/Toast', () => ({
  useToastActions: () => ({
    success: successMock,
    error: errorMock,
  }),
}))

vi.mock('@/lib/compat/featureDetection', () => ({
  PLATFORM_FALLBACK_SNAPSHOT: {
    isMobile: false,
    isSafari: false,
    isWeChat: false,
    canClipboardPNG: true,
    userAgent: '',
    supportsDownload: true,
    supportsFileAPI: true,
    supportsCanvas: true,
    localStorage: true,
    sessionStorage: true,
  },
  detectPlatformFeatures: () => ({
    isMobile: false,
    isSafari: false,
    isWeChat: false,
    canClipboardPNG: true,
    userAgent: '',
    supportsDownload: true,
    supportsFileAPI: true,
    supportsCanvas: true,
    localStorage: true,
    sessionStorage: true,
  }),
}))

vi.mock('@/lib/studio/export', () => ({
  exportStudioPNG: exportPNGMock,
  exportStudioStaticGIF: exportGIFMock,
  downloadExportResult: downloadExportResultMock,
}))

vi.mock('@/lib/export/clipboard', () => ({
  copyBlobToClipboard: copyBlobMock,
  getCopyLimitations: () => ({ supported: true }),
}))

vi.mock('@/lib/metrics/events', () => ({
  trackEditorEvent: trackEditorEventMock,
}))

const sampleState: StudioDocumentState = {
  mode: 'free-bubbles',
  media: { kind: 'transparent', width: 800, height: 600 },
  bubbles: [],
  selectedBubbleId: null,
  cutout: {
    renderStyle: 'cutout',
    shape: 'rounded',
    position: 'top',
    tailAlign: 'left',
    depth: 'normal',
  },
  discordPreview: false,
  defaultBubbleStyle: 'classic',
}

describe('StudioExportBar', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    const mockBlob = new Blob(['test'], { type: 'image/png' })
    exportPNGMock.mockResolvedValue({
      blob: mockBlob,
      dataUrl: 'data:image/png;base64,abc',
      width: 400,
      height: 300,
      size: 2048,
      filename: 'speechmeme-bubble.png',
    })
    exportGIFMock.mockResolvedValue({
      blob: new Blob(['gif'], { type: 'image/gif' }),
      dataUrl: 'blob:gif',
      width: 400,
      height: 300,
      size: 2048,
      filename: 'speechmeme-discord.gif',
    })
    downloadExportResultMock.mockClear()
    copyBlobMock.mockClear()
    successMock.mockClear()
    errorMock.mockClear()
    trackEditorEventMock.mockClear()
    window.localStorage.clear()
    window.sessionStorage.clear()
  })

  it('triggers export and post-export helper without opening donation modal after PNG download', async () => {
    render(
      <StudioExportBar state={sampleState} presetSlug="home" primaryExport="png" />,
    )

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Download PNG' }))
    })

    expect(downloadExportResultMock).toHaveBeenCalledTimes(1)
    expect(trackEditorEventMock).toHaveBeenCalledWith(
      'export_png',
      expect.objectContaining({ preset_slug: 'home', mode: 'free-bubbles' }),
    )
    expect(screen.getByText('Press Ctrl+V to edit next')).toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(5000)
    })

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.queryByText('🍰 Made something you like?')).not.toBeInTheDocument()
  })

  it('prioritizes Export Discord GIF in discord-cutout mode', async () => {
    render(
      <StudioExportBar
        state={{ ...sampleState, mode: 'discord-cutout' }}
        presetSlug="discord-speech-bubble-maker"
        primaryExport="gif"
      />,
    )

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Export Discord GIF' }))
    })

    expect(exportGIFMock).toHaveBeenCalledTimes(1)
    expect(trackEditorEventMock).toHaveBeenCalledWith(
      'export_gif',
      expect.objectContaining({
        preset_slug: 'discord-speech-bubble-maker',
        mode: 'discord-cutout',
      }),
    )
  })
})
