import { BubbleStyle, BubbleTail, BubbleTailSize } from '@/lib/fabric/bubble'

export interface BubbleSettings {
  style: BubbleStyle
  tail: BubbleTail
  transparent: boolean
  tailSize: BubbleTailSize
}

export interface TextSettings {
  fontFamily: string
  fontSize: number
  color: string
  textAlign: 'left' | 'center' | 'right'
}

export interface EditorSettings {
  bubble: BubbleSettings
  text: TextSettings
  version: string // For future migrations
}

const DEFAULT_SETTINGS: EditorSettings = {
  bubble: {
    style: 'rounded',
    tail: 'left',
    transparent: false,
    tailSize: 'regular'
  },
  text: {
    fontFamily: 'Inter',
    fontSize: 24,
    color: '#000000',
    textAlign: 'left'
  },
  version: '1.0.0'
}

const STORAGE_KEY = 'speechmeme-editor-settings'

/**
 * Load settings from localStorage
 */
export function loadSettings(): EditorSettings {
  try {
    if (typeof window === 'undefined') {
      return DEFAULT_SETTINGS
    }

    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      return DEFAULT_SETTINGS
    }

    const parsed = JSON.parse(stored)

    // Validate and merge with defaults (for backwards compatibility)
    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      bubble: {
        ...DEFAULT_SETTINGS.bubble,
        ...(parsed.bubble || {})
      },
      text: {
        ...DEFAULT_SETTINGS.text,
        ...(parsed.text || {})
      }
    }
  } catch (error) {
    console.warn('Failed to load settings from localStorage:', error)
    return DEFAULT_SETTINGS
  }
}

/**
 * Save settings to localStorage
 */
export function saveSettings(settings: Partial<EditorSettings>): void {
  try {
    if (typeof window === 'undefined') {
      return
    }

    const currentSettings = loadSettings()
    const newSettings = {
      ...currentSettings,
      ...settings,
      // Merge nested objects
      bubble: {
        ...currentSettings.bubble,
        ...(settings.bubble || {})
      },
      text: {
        ...currentSettings.text,
        ...(settings.text || {})
      }
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings))
  } catch (error) {
    console.warn('Failed to save settings to localStorage:', error)
  }
}

/**
 * Save bubble settings
 */
export function saveBubbleSettings(bubbleSettings: Partial<BubbleSettings>): void {
  const currentSettings = loadSettings()
  saveSettings({
    ...currentSettings,
    bubble: {
      ...currentSettings.bubble,
      ...bubbleSettings
    }
  })
}

/**
 * Save text settings
 */
export function saveTextSettings(textSettings: Partial<TextSettings>): void {
  const currentSettings = loadSettings()
  saveSettings({
    ...currentSettings,
    text: {
      ...currentSettings.text,
      ...textSettings
    }
  })
}

/**
 * Get bubble settings
 */
export function getBubbleSettings(): BubbleSettings {
  const settings = loadSettings()
  return settings.bubble
}

/**
 * Get text settings
 */
export function getTextSettings(): TextSettings {
  const settings = loadSettings()
  return settings.text
}

/**
 * Reset all settings to defaults
 */
export function resetSettings(): void {
  try {
    if (typeof window === 'undefined') {
      return
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_SETTINGS))
  } catch (error) {
    console.warn('Failed to reset settings:', error)
  }
}

/**
 * Clear all settings from localStorage
 */
export function clearSettings(): void {
  try {
    if (typeof window === 'undefined') {
      return
    }

    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.warn('Failed to clear settings:', error)
  }
}

/**
 * Check if settings exist in localStorage
 */
export function hasSettings(): boolean {
  try {
    if (typeof window === 'undefined') {
      return false
    }

    return localStorage.getItem(STORAGE_KEY) !== null
  } catch (err) {
    void err
    return false
  }
}

/**
 * Export settings as JSON string (for backup/share)
 */
export function exportSettings(): string {
  const settings = loadSettings()
  return JSON.stringify(settings, null, 2)
}

/**
 * Import settings from JSON string
 */
export function importSettings(jsonString: string): boolean {
  try {
    const settings = JSON.parse(jsonString)

    // Basic validation
    if (!settings.bubble || !settings.text) {
      throw new Error('Invalid settings format')
    }

    saveSettings(settings)
    return true
  } catch (error) {
    console.error('Failed to import settings:', error)
    return false
  }
}
