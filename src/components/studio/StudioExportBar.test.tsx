import { act, fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import StudioExportBar from './StudioExportBar'
import type { StudioDocumentState } from '@/lib/studio/types'

const {
  exportPNGMock,
  exportGIFMock,
  downloadExportResultMock,
  copyBlobMock,
  copyBlobPromiseMock,
  shareBlobAsFileMock,
  detectPlatformFeaturesMock,
  successMock,
  errorMock,
  trackEditorEventMock,
} = vi.hoisted(() => ({
  exportPNGMock: vi.fn(),
  exportGIFMock: vi.fn(),
  downloadExportResultMock: vi.fn(),
  copyBlobMock: vi.fn(),
  copyBlobPromiseMock: vi.fn(),
  shareBlobAsFileMock: vi.fn(),
  detectPlatformFeaturesMock: vi.fn(),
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
    canShareFiles: false,
    userAgent: '',
    supportsDownload: true,
    supportsFileAPI: true,
    supportsCanvas: true,
    localStorage: true,
    sessionStorage: true,
  },
  detectPlatformFeatures: () => detectPlatformFeaturesMock(),
}))

vi.mock('@/lib/studio/export', () => ({
  exportStudioPNG: exportPNGMock,
  exportStudioStaticGIF: exportGIFMock,
  downloadExportResult: downloadExportResultMock,
}))

vi.mock('@/lib/export/clipboard', () => ({
  copyBlobToClipboard: copyBlobMock,
  copyBlobPromiseToClipboard: copyBlobPromiseMock,
  shareBlobAsFile: shareBlobAsFileMock,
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
    copyBlobPromiseMock.mockClear()
    shareBlobAsFileMock.mockReset()
    shareBlobAsFileMock.mockResolvedValue('shared')
    exportPNGMock.mockClear()
    exportGIFMock.mockClear()
    detectPlatformFeaturesMock.mockReturnValue({
      isMobile: false,
      isSafari: false,
      isWeChat: false,
      canClipboardPNG: true,
      canShareFiles: false,
      userAgent: '',
      supportsDownload: true,
      supportsFileAPI: true,
      supportsCanvas: true,
      localStorage: true,
      sessionStorage: true,
    })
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
    expect(exportPNGMock).toHaveBeenCalledWith(sampleState)
    expect(trackEditorEventMock).toHaveBeenCalledWith(
      'export_png',
      expect.objectContaining({ preset_slug: 'home', mode: 'free-bubbles' }),
    )
    expect(screen.getByText('Press Ctrl+V to edit next')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Share' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Copy Link' })).not.toBeInTheDocument()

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

  it('uses Promise-based clipboard write on desktop Safari', async () => {
    detectPlatformFeaturesMock.mockReturnValue({
      isMobile: false,
      isSafari: true,
      isWeChat: false,
      canClipboardPNG: true,
      canShareFiles: false,
      userAgent: 'Safari/605.1.15',
      supportsDownload: true,
      supportsFileAPI: true,
      supportsCanvas: true,
      localStorage: true,
      sessionStorage: true,
    })
    copyBlobPromiseMock.mockResolvedValue(undefined)

    render(
      <StudioExportBar state={sampleState} presetSlug="home" primaryExport="png" />,
    )

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy PNG' }))
    })

    expect(copyBlobPromiseMock).toHaveBeenCalledTimes(1)
    expect(copyBlobPromiseMock.mock.calls[0][0]).toBeInstanceOf(Promise)
    expect(copyBlobPromiseMock.mock.calls[0][1]).toBe('image/png')
    expect(copyBlobMock).not.toHaveBeenCalled()
    expect(successMock).toHaveBeenCalledWith('PNG copied to clipboard!')
  })

  it('shows Share GIF on mobile with Web Share file support and ignores user abort', async () => {
    detectPlatformFeaturesMock.mockReturnValue({
      isMobile: true,
      isSafari: true,
      isWeChat: false,
      canClipboardPNG: false,
      canShareFiles: true,
      userAgent: 'iPhone Safari',
      supportsDownload: true,
      supportsFileAPI: true,
      supportsCanvas: true,
      localStorage: true,
      sessionStorage: true,
    })
    shareBlobAsFileMock.mockResolvedValueOnce('shared').mockResolvedValueOnce('aborted')

    render(
      <StudioExportBar
        state={{ ...sampleState, mode: 'discord-cutout' }}
        presetSlug="discord-speech-bubble-maker"
        primaryExport="gif"
      />,
    )

    expect(screen.queryByRole('button', { name: 'Copy PNG' })).not.toBeInTheDocument()
    const shareBtn = screen.getByRole('button', { name: 'Share GIF' })
    expect(shareBtn).toBeEnabled()

    await act(async () => {
      fireEvent.click(shareBtn)
    })
    expect(shareBlobAsFileMock).toHaveBeenCalledTimes(1)
    expect(trackEditorEventMock).toHaveBeenCalledWith(
      'export_gif',
      expect.objectContaining({ action: 'share', mode: 'discord-cutout' }),
    )

    errorMock.mockClear()
    await act(async () => {
      fireEvent.click(shareBtn)
    })
    expect(shareBlobAsFileMock).toHaveBeenCalledTimes(2)
    expect(errorMock).not.toHaveBeenCalled()
  })
})
