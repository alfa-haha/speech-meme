import * as fabric from 'fabric'

export interface UndoRedoOptions {
  maxStackSize?: number
  debounceMs?: number
  autoSave?: boolean
}

export interface UndoRedoState {
  canUndo: boolean
  canRedo: boolean
  currentIndex: number
  stackSize: number
}

class UndoRedoManager {
  private stack: string[] = []
  private index: number = -1
  private timer: ReturnType<typeof setTimeout> | null = null
  private canvas: fabric.Canvas | null = null
  private options: Required<UndoRedoOptions>

  constructor(options: UndoRedoOptions = {}) {
    this.options = {
      maxStackSize: options.maxStackSize || 10,
      debounceMs: options.debounceMs || 300,
      autoSave: options.autoSave !== false
    }
  }

  /**
   * Initialize with a canvas instance
   */
  initialize(canvas: fabric.Canvas): void {
    this.canvas = canvas
    this.stack = []
    this.index = -1

    if (this.options.autoSave) {
      this.setupAutoSave()
    }

    // Save initial state
    this.save()
  }

  /**
   * Setup automatic saving on canvas changes
   */
  private setupAutoSave(): void {
    if (!this.canvas) return

    const saveState = () => {
      this.save()
    }

    // Listen to various canvas events
    this.canvas.on('object:added', saveState)
    this.canvas.on('object:removed', saveState)
    this.canvas.on('object:modified', saveState)
    this.canvas.on('object:scaling', saveState)
    this.canvas.on('object:moving', saveState)
    this.canvas.on('object:rotating', saveState)

    // Throttled save for continuous events
    this.canvas.on('object:scaling', () => this.debouncedSave())
    this.canvas.on('object:moving', () => this.debouncedSave())
  }

  /**
   * Debounced save to prevent too frequent saves
   */
  private debouncedSave(): void {
    if (this.timer) clearTimeout(this.timer)
    this.timer = setTimeout(() => {
      this.save()
    }, this.options.debounceMs)
  }

  /**
   * Save current canvas state
   */
  save(): void {
    if (!this.canvas) return

    try {
      // Get canvas JSON representation
      const json = JSON.stringify(this.canvas.toJSON())

      // Remove any states after current index
      this.stack = this.stack.slice(0, this.index + 1)

      // Add new state
      this.stack.push(json)
      this.index++

      // Limit stack size
      if (this.stack.length > this.options.maxStackSize) {
        this.stack.shift()
        this.index--
      }

      console.log(`UndoRedo: Saved state ${this.index + 1}/${this.stack.length}`)
    } catch (error) {
      console.error('Failed to save canvas state:', error)
    }
  }

  /**
   * Undo to previous state
   */
  undo(): boolean {
    if (!this.canUndo()) {
      console.warn('Cannot undo: no previous state')
      return false
    }

    if (!this.canvas) {
      console.error('Canvas not initialized')
      return false
    }

    try {
      this.index--
      const json = this.stack[this.index]

      // Load previous state
      this.canvas.loadFromJSON(json, () => {
        this.canvas?.renderAll()
        console.log(`UndoRedo: Undid to state ${this.index + 1}/${this.stack.length}`)
      })

      return true
    } catch (error) {
      console.error('Failed to undo:', error)
      return false
    }
  }

  /**
   * Redo to next state
   */
  redo(): boolean {
    if (!this.canRedo()) {
      console.warn('Cannot redo: no next state')
      return false
    }

    if (!this.canvas) {
      console.error('Canvas not initialized')
      return false
    }

    try {
      this.index++
      const json = this.stack[this.index]

      // Load next state
      this.canvas.loadFromJSON(json, () => {
        this.canvas?.renderAll()
        console.log(`UndoRedo: Redid to state ${this.index + 1}/${this.stack.length}`)
      })

      return true
    } catch (error) {
      console.error('Failed to redo:', error)
      return false
    }
  }

  /**
   * Check if undo is possible
   */
  canUndo(): boolean {
    return this.index > 0
  }

  /**
   * Check if redo is possible
   */
  canRedo(): boolean {
    return this.index < this.stack.length - 1
  }

  /**
   * Get current undo/redo state
   */
  getState(): UndoRedoState {
    return {
      canUndo: this.canUndo(),
      canRedo: this.canRedo(),
      currentIndex: this.index,
      stackSize: this.stack.length
    }
  }

  /**
   * Clear all history
   */
  clear(): void {
    this.stack = []
    this.index = -1
    console.log('UndoRedo: Cleared all history')
  }

  /**
   * Reset to initial state
   */
  reset(): void {
    this.clear()
    if (this.canvas && this.options.autoSave) {
      this.save() // Save empty state
    }
  }

  /**
   * Get stack size
   */
  getStackSize(): number {
    return this.stack.length
  }

  /**
   * Get current index
   */
  getCurrentIndex(): number {
    return this.index
  }

  /**
   * Cleanup event listeners
   */
  destroy(): void {
    if (this.timer) {
      clearTimeout(this.timer)
    }

    if (this.canvas) {
      this.canvas.off('object:added')
      this.canvas.off('object:removed')
      this.canvas.off('object:modified')
      this.canvas.off('object:scaling')
      this.canvas.off('object:moving')
      this.canvas.off('object:rotating')
    }

    this.canvas = null
  }
}

// Global instance
const globalUndoRedo = new UndoRedoManager()

/**
 * Get global undo/redo manager
 */
export function getUndoRedoManager(): UndoRedoManager {
  return globalUndoRedo
}

/**
 * Initialize undo/redo for a canvas
 */
export function initializeUndoRedo(canvas: fabric.Canvas, options?: UndoRedoOptions): void {
  // options reserved for future use
  void options
  globalUndoRedo.initialize(canvas)
}

/**
 * Save current canvas state
 */
export function saveState(): void {
  globalUndoRedo.save()
}

/**
 * Undo to previous state
 */
export function undo(): boolean {
  return globalUndoRedo.undo()
}

/**
 * Redo to next state
 */
export function redo(): boolean {
  return globalUndoRedo.redo()
}

/**
 * Check if undo is available
 */
export function canUndo(): boolean {
  return globalUndoRedo.canUndo()
}

/**
 * Check if redo is available
 */
export function canRedo(): boolean {
  return globalUndoRedo.canRedo()
}

/**
 * Get current undo/redo state
 */
export function getUndoRedoState(): UndoRedoState {
  return globalUndoRedo.getState()
}

/**
 * Clear undo/redo history
 */
export function clearHistory(): void {
  globalUndoRedo.clear()
}

/**
 * Reset undo/redo to initial state
 */
export function resetHistory(): void {
  globalUndoRedo.reset()
}

/**
 * Keyboard shortcuts for undo/redo
 */
export function setupKeyboardShortcuts(canvas?: fabric.Canvas): () => void {
  if (typeof window === 'undefined') return () => {}
  void canvas

  const handleKeyDown = (e: KeyboardEvent) => {
    // Ctrl+Z or Cmd+Z for undo
    if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
      e.preventDefault()
      undo()
    }

    // Ctrl+Shift+Z or Cmd+Shift+Z for redo
    // Ctrl+Y or Cmd+Y for redo
    if (
      ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'z') ||
      ((e.ctrlKey || e.metaKey) && e.key === 'y')
    ) {
      e.preventDefault()
      redo()
    }
  }

  window.addEventListener('keydown', handleKeyDown)

  // Return cleanup function
  return () => {
    window.removeEventListener('keydown', handleKeyDown)
  }
}
