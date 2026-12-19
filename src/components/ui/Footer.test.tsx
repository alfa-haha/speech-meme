import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import Footer from './Footer'

const {
  usePathnameMock,
  detectPlatformFeaturesMock,
  trackEditorEventMock,
} = vi.hoisted(() => ({
  usePathnameMock: vi.fn(),
  detectPlatformFeaturesMock: vi.fn(),
  trackEditorEventMock: vi.fn(),
}))

vi.mock('next/navigation', () => ({
  usePathname: () => usePathnameMock(),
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

vi.mock('@/lib/metrics/events', () => ({
  trackEditorEvent: trackEditorEventMock,
}))

describe('Footer', () => {
  const originalShare = navigator.share
  const originalClipboard = navigator.clipboard

  beforeEach(() => {
    usePathnameMock.mockReturnValue('/thought-bubble-generator/')
    detectPlatformFeaturesMock.mockReturnValue({
      isMobile: false,
      isSafari: false,
      isWeChat: false,
      canClipboardPNG: true,
      canShareFiles: false,
      userAgent: 'Macintosh',
      supportsDownload: true,
      supportsFileAPI: true,
      supportsCanvas: true,
      localStorage: true,
      sessionStorage: true,
    })
    trackEditorEventMock.mockClear()

    Object.defineProperty(navigator, 'share', {
      configurable: true,
      writable: true,
      value: vi.fn().mockResolvedValue(undefined),
    })
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      writable: true,
      value: {
        writeText: vi.fn().mockResolvedValue(undefined),
      },
    })
  })

  afterEach(() => {
    cleanup()
    Object.defineProperty(navigator, 'share', {
      configurable: true,
      writable: true,
      value: originalShare,
    })
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      writable: true,
      value: originalClipboard,
    })
  })

  it('renders a quiet external support link to Ko-fi', () => {
    render(<Footer />)

    const supportLink = screen.getByRole('link', { name: /Support SpeechMeme/i })
    expect(supportLink).toHaveAttribute('href', 'https://ko-fi.com/alfahaha')
    expect(supportLink).toHaveAttribute('target', '_blank')

    const rel = supportLink.getAttribute('rel') ?? ''
    expect(rel).toContain('noopener')
    expect(rel).toContain('noreferrer')

    const changelogLink = screen.getByRole('link', { name: 'Changelog' })
    expect(changelogLink.getAttribute('href')?.replace(/\/+$/, '')).toBe('/changelog')
  })

  it('opens ShareModal on desktop even when navigator.share exists, shows canonical route URL, copies without closing, and closes on Escape', async () => {
    render(<Footer />)

    fireEvent.click(screen.getByRole('button', { name: 'Share SpeechMeme' }))

    expect(navigator.share).not.toHaveBeenCalled()
    const dialog = screen.getByRole('dialog', { name: 'Share this page' })
    expect(dialog).toBeInTheDocument()
    expect(screen.getByLabelText('Page link')).toHaveValue(
      'https://speechmeme.org/thought-bubble-generator/',
    )
    expect(screen.getByRole('link', { name: 'X' })).toHaveAttribute(
      'href',
      expect.stringContaining('https://x.com/intent/tweet?'),
    )
    expect(screen.getByRole('link', { name: 'Reddit' })).toHaveAttribute(
      'href',
      expect.stringContaining('https://www.reddit.com/submit?'),
    )
    expect(screen.getByRole('link', { name: 'WhatsApp' })).toHaveAttribute(
      'href',
      expect.stringContaining('https://wa.me/?text='),
    )
    expect(screen.getByRole('link', { name: 'Telegram' })).toHaveAttribute(
      'href',
      expect.stringContaining('https://t.me/share/url?'),
    )
    expect(screen.getByRole('button', { name: /More sharing options/i })).toBeInTheDocument()

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy Link' }))
    })

    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
      'https://speechmeme.org/thought-bubble-generator/',
    )
    expect(screen.getByRole('dialog', { name: 'Share this page' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Copied!' })).toBeInTheDocument()
    expect(trackEditorEventMock).toHaveBeenCalledWith('share_action', {
      channel: 'copy_link',
      surface: 'footer',
    })

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('uses native navigator.share directly on mobile without opening the modal', async () => {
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

    render(<Footer />)

    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Share SpeechMeme' }))
    })

    expect(navigator.share).toHaveBeenCalledWith({
      title: expect.any(String),
      url: 'https://speechmeme.org/thought-bubble-generator/',
    })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(trackEditorEventMock).toHaveBeenCalledWith('share_open', {
      surface: 'footer',
      method: 'native',
    })
    expect(trackEditorEventMock).toHaveBeenCalledWith('share_action', {
      channel: 'native',
      surface: 'footer',
    })
  })
})
