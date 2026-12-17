import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ThemeToggle from './ThemeToggle'

function createMatchMediaController(initialDark: boolean) {
  let isDark = initialDark
  const listeners = new Set<(event: MediaQueryListEvent) => void>()

  const matchMediaMock = vi.fn().mockImplementation((query: string) => ({
    get matches() {
      return query === '(prefers-color-scheme: dark)' ? isDark : false
    },
    media: query,
    onchange: null,
    addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
      listeners.add(listener)
    },
    removeEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
      listeners.delete(listener)
    },
    addListener: (listener: (event: MediaQueryListEvent) => void) => {
      listeners.add(listener)
    },
    removeListener: (listener: (event: MediaQueryListEvent) => void) => {
      listeners.delete(listener)
    },
    dispatchEvent: () => true,
  }))

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: matchMediaMock,
  })

  return {
    emitChange(nextDark: boolean) {
      isDark = nextDark
      const event = { matches: nextDark, media: '(prefers-color-scheme: dark)' } as MediaQueryListEvent
      for (const listener of listeners) {
        listener(event)
      }
    },
  }
}

describe('ThemeToggle', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
    document.documentElement.style.colorScheme = ''
  })

  afterEach(() => {
    cleanup()
    window.localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
    document.documentElement.style.colorScheme = ''
  })

  it('defaults to paper when OS prefers light and no localStorage override exists', () => {
    createMatchMediaController(false)
    render(<ThemeToggle />)

    const button = screen.getByRole('button', {
      name: 'Switch between Paper light mode and Arcade dark mode',
    })
    expect(document.documentElement.getAttribute('data-theme')).toBe('paper')
    expect(document.documentElement.style.colorScheme).toBe('light')
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(button).toHaveTextContent('Paper')
  })

  it('defaults to arcade when OS prefers dark and no localStorage override exists', () => {
    createMatchMediaController(true)
    render(<ThemeToggle />)

    const button = screen.getByRole('button', {
      name: 'Switch between Paper light mode and Arcade dark mode',
    })
    expect(document.documentElement.getAttribute('data-theme')).toBe('arcade')
    expect(document.documentElement.style.colorScheme).toBe('dark')
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(button).toHaveTextContent('Arcade')
  })

  it('respects persisted localStorage theme over OS preference on mount', () => {
    createMatchMediaController(true)
    window.localStorage.setItem('speechmeme-theme', 'paper')
    render(<ThemeToggle />)

    const button = screen.getByRole('button', {
      name: 'Switch between Paper light mode and Arcade dark mode',
    })
    expect(document.documentElement.getAttribute('data-theme')).toBe('paper')
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(button).toHaveTextContent('Paper')
  })

  it('toggles between paper and arcade on click and persists to localStorage', () => {
    createMatchMediaController(false)
    render(<ThemeToggle />)

    const button = screen.getByRole('button', {
      name: 'Switch between Paper light mode and Arcade dark mode',
    })

    fireEvent.click(button)
    expect(document.documentElement.getAttribute('data-theme')).toBe('arcade')
    expect(document.documentElement.style.colorScheme).toBe('dark')
    expect(window.localStorage.getItem('speechmeme-theme')).toBe('arcade')
    expect(button).toHaveAttribute('aria-pressed', 'true')
    expect(button).toHaveTextContent('Arcade')

    fireEvent.click(button)
    expect(document.documentElement.getAttribute('data-theme')).toBe('paper')
    expect(document.documentElement.style.colorScheme).toBe('light')
    expect(window.localStorage.getItem('speechmeme-theme')).toBe('paper')
    expect(button).toHaveAttribute('aria-pressed', 'false')
    expect(button).toHaveTextContent('Paper')
  })

  it('follows live OS matchMedia changes only before manual override', () => {
    const media = createMatchMediaController(false)
    render(<ThemeToggle />)

    const button = screen.getByRole('button', {
      name: 'Switch between Paper light mode and Arcade dark mode',
    })
    expect(button).toHaveTextContent('Paper')

    act(() => {
      media.emitChange(true)
    })
    expect(document.documentElement.getAttribute('data-theme')).toBe('arcade')
    expect(button).toHaveTextContent('Arcade')

    // Manual override persists and stops OS auto-switching
    fireEvent.click(button)
    expect(window.localStorage.getItem('speechmeme-theme')).toBe('paper')
    expect(button).toHaveTextContent('Paper')

    act(() => {
      media.emitChange(true)
    })
    expect(document.documentElement.getAttribute('data-theme')).toBe('paper')
    expect(button).toHaveTextContent('Paper')
  })
})
