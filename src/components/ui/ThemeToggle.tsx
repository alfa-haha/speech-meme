'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

type ThemeMode = 'paper' | 'arcade'

const STORAGE_KEY = 'speechmeme-theme'

function readStoredTheme(): ThemeMode | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'paper' || saved === 'arcade') {
      return saved
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  return null
}

function resolveInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme')
    if (attr === 'paper' || attr === 'arcade') {
      return attr
    }
  }

  if (typeof window !== 'undefined') {
    const stored = readStoredTheme()
    if (stored) return stored

    if (typeof window.matchMedia === 'function') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'arcade'
        : 'paper'
    }
  }

  return 'arcade'
}

function applyTheme(next: ThemeMode) {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', next)
  document.documentElement.style.colorScheme = next === 'arcade' ? 'dark' : 'light'
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode | null>(null)

  useEffect(() => {
    const initial = resolveInitialTheme()
    applyTheme(initial)
    setTheme(initial)

    if (typeof window.matchMedia !== 'function') return

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handleSystemChange = (event: MediaQueryListEvent) => {
      if (readStoredTheme() !== null) return
      const next: ThemeMode = event.matches ? 'arcade' : 'paper'
      applyTheme(next)
      setTheme(next)
    }

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleSystemChange)
      return () => mediaQuery.removeEventListener('change', handleSystemChange)
    }

    if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(handleSystemChange)
      return () => mediaQuery.removeListener(handleSystemChange)
    }
  }, [])

  const handleToggle = () => {
    const current = theme ?? resolveInitialTheme()
    const next: ThemeMode = current === 'arcade' ? 'paper' : 'arcade'
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
    applyTheme(next)
    setTheme(next)
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Switch between Paper light mode and Arcade dark mode"
      aria-pressed={theme === 'arcade'}
      title={
        theme === 'paper'
          ? 'Switch to Arcade dark mode'
          : 'Switch to Paper light mode'
      }
      className="h-9 min-w-[84px] sm:min-w-[94px] px-2.5 sm:px-3 rounded-full border-2 border-[var(--border-subtle)] bg-[var(--bg-tray)] text-[var(--text-primary)] hover:border-[var(--cta-lime)] transition-colors inline-flex items-center justify-center gap-1.5 text-xs font-display font-bold cursor-pointer focus-ring select-none"
    >
      {theme === null ? (
        <span className="inline-block w-14 h-3.5 opacity-0" aria-hidden="true">
          Theme
        </span>
      ) : theme === 'paper' ? (
        <>
          <Sun className="w-3.5 h-3.5 text-[#D97706] shrink-0" aria-hidden="true" />
          <span>Paper</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-[#B8FF01] shrink-0" aria-hidden="true" />
          <span>Arcade</span>
        </>
      )}
    </button>
  )
}
