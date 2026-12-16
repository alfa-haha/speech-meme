import type { BubbleFontId, StrokeWeight } from '@/lib/studio/types'

export interface StudioPreferences {
  font: BubbleFontId
  strokeWidth: StrokeWeight
  themeId: string
  version: string
}

const DEFAULT_PREFERENCES: StudioPreferences = {
  font: 'meme',
  strokeWidth: 4,
  themeId: 'classic-white',
  version: '2.0.0',
}

const STORAGE_KEY = 'speechmeme-studio-preferences'

export function loadStudioPreferences(): StudioPreferences {
  try {
    if (typeof window === 'undefined') {
      return DEFAULT_PREFERENCES
    }

    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      return DEFAULT_PREFERENCES
    }

    const parsed = JSON.parse(stored) as Partial<StudioPreferences>
    return {
      ...DEFAULT_PREFERENCES,
      ...parsed,
    }
  } catch {
    return DEFAULT_PREFERENCES
  }
}

export function saveStudioPreferences(partial: Partial<StudioPreferences>): void {
  try {
    if (typeof window === 'undefined') {
      return
    }

    const current = loadStudioPreferences()
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...current,
        ...partial,
      }),
    )
  } catch {
    // Ignore storage quota errors
  }
}
