import { act, fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import EditorExportActions from '@/components/editor/EditorExportActions'

const {
  exportPNGMock,
  exportGIFSingleFrameMock,
  downloadImageMock,
  copyPNGMock,
  successMock,
  errorMock,
  trackEditorEventMock,
} = vi.hoisted(() => ({
  exportPNGMock: vi.fn(),
  exportGIFSingleFrameMock: vi.fn(),
  downloadImageMock: vi.fn(),
  copyPNGMock: vi.fn(),
  successMock: vi.fn(),
  errorMock: vi.fn(),
  trackEditorEventMock: vi.fn(),
}))

vi.mock('next/navigation', () => ({
  useSearchParams: () => ({
    get: () => null,
  }),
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

vi.mock('@/lib/fabric/export', () => ({
  exportPNG: exportPNGMock,
  exportGIFSingleFrame: exportGIFSingleFrameMock,
  downloadImage: downloadImageMock,
}))

vi.mock('@/lib/fabric/clipboard', () => ({
  copyPNG: copyPNGMock,
  getCopyLimitations: () => ({ supported: true }),
}))

vi.mock('@/lib/metrics/events', () => ({
  trackEditorEvent: trackEditorEventMock,
}))

vi.mock('@/lib/content/examples', () => ({
  getExampleTrackingParams: () => undefined,
}))

vi.mock('@/lib/hooks/useMedia', () => ({
  useIsSmallScreen: () => false,
}))

vi.mock('@/components/editor/TemplateExportActions', () => ({
  default: () => null,
}))

describe('EditorExportActions donation prompt integration', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    exportPNGMock.mockResolvedValue({
      dataUrl: 'data:image/png;base64,abc',
      width: 100,
      height: 100,
      size: 2048,
      filename: 'speechmeme-test.png',
    })
    exportGIFSingleFrameMock.mockResolvedValue({
      dataUrl: 'blob:test',
      width: 100,
      height: 100,
      size: 2048,
      filename: 'speechmeme-test.gif',
    })
    downloadImageMock.mockClear()
    copyPNGMock.mockClear()
    successMock.mockClear()
    errorMock.mockClear()
    trackEditorEventMock.mockClear()
    window.localStorage.clear()
    window.sessionStorage.clear()
  })

  it('shows the donation prompt 1 second after a successful PNG download', async () => {
    render(<EditorExportActions canvas={{} as never} disabled={false} activeTab="bubble" />)

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Download PNG' }))
    })

    act(() => {
      vi.advanceTimersByTime(999)
    })

    expect(screen.queryByText('Made something you like?')).not.toBeInTheDocument()

    act(() => {
      vi.advanceTimersByTime(1)
    })

    expect(screen.getByText('🍰 Made something you like?')).toBeInTheDocument()
  })

  it('adds local hover motion styling only to the secondary export buttons', () => {
    render(<EditorExportActions canvas={{} as never} disabled={false} activeTab="bubble" />)

    const downloadButton = screen.getByRole('button', { name: 'Download PNG' })
    const gifButton = screen.getByRole('button', { name: 'Export Static GIF' })
    const copyButton = screen.getByRole('button', { name: 'Copy PNG' })

    expect(gifButton.className).toContain('hover:-translate-y-px')
    expect(gifButton.className).toContain('hover:!border-primary/50')
    expect(gifButton.className).toContain('hover:!bg-primary/10')
    expect(gifButton.className).toContain('hover:shadow-[0_8px_24px_rgba(108,99,255,0.16)]')

    expect(copyButton.className).toContain('hover:-translate-y-px')
    expect(copyButton.className).toContain('hover:!border-primary/50')
    expect(copyButton.className).toContain('hover:!bg-primary/10')
    expect(copyButton.className).toContain('hover:shadow-[0_8px_24px_rgba(108,99,255,0.16)]')

    expect(downloadButton.className).not.toContain('hover:-translate-y-px')
    expect(downloadButton.className).not.toContain('hover:!bg-primary/10')
  })
})
