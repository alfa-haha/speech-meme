import * as fabric from 'fabric'
import { attachTextboxConstraints, ensureTextboxWidth, clampTextboxToBackground, shrinkToFitBackground } from '@/lib/fabric/textBounds'
import { attachTextboxControls, attachTextboxClickToEdit } from '@/lib/fabric/textControls'
import { isBubbleTextGroup, ungroupObjects } from '@/lib/fabric/bind'

type AnyFabric = fabric.Object | fabric.Textbox | fabric.Group
type FabricTextboxOptions = ConstructorParameters<typeof fabric.Textbox>[1]

function isTextbox(obj: AnyFabric | null | undefined): obj is fabric.Textbox {
  return !!obj && obj.type === 'textbox' && obj instanceof fabric.Textbox
}

function getFirstTextboxFromSelection(sel: AnyFabric | null): fabric.Textbox | null {
  if (!sel) return null
  if (isTextbox(sel)) return sel
  if (sel.type === 'group' && sel instanceof fabric.Group) {
    const objs = sel.getObjects()
    for (const o of objs) {
      if (isTextbox(o as AnyFabric)) return o as fabric.Textbox
    }
  }
  return null
}

function addTextboxToCanvas(canvas: fabric.Canvas, textbox: fabric.Textbox, offset = { dx: 20, dy: 20 }) {
  // Ensure interaction and constraints
  ensureTextboxWidth(canvas, textbox)
  textbox.set({ left: (textbox.left || 0) + offset.dx, top: (textbox.top || 0) + offset.dy })
  clampTextboxToBackground(canvas, textbox)
  shrinkToFitBackground(canvas, textbox)
  attachTextboxConstraints(canvas, textbox)
  attachTextboxControls(canvas, textbox)
  attachTextboxClickToEdit(textbox)
  canvas.add(textbox)
  canvas.setActiveObject(textbox)
  canvas.requestRenderAll()
}

export function setupTextKeyboardShortcuts(canvas: fabric.Canvas): () => void {
  if (typeof window === 'undefined') return () => {}

  // In-memory clipboard for textboxes
  let lastCopied: unknown | null = null
  let lastCopiedAbsLT: { left: number; top: number } | null = null

  const getActiveObject = (): AnyFabric | null => canvas.getActiveObject() as AnyFabric | null

  const handleDelete = (e: KeyboardEvent) => {
    const sel = getActiveObject()
    if (!sel) return false

    // If editing text, let native behavior proceed
    if (isTextbox(sel) && sel.isEditing) return false

    if (isTextbox(sel)) {
      canvas.remove(sel)
      canvas.requestRenderAll()
      e.preventDefault()
      return true
    }

    if (sel.type === 'group' && sel instanceof fabric.Group) {
      if (isBubbleTextGroup(sel)) {
        const { text } = ungroupObjects(canvas, sel)
        if (text) canvas.remove(text)
        canvas.requestRenderAll()
        e.preventDefault()
        return true
      }
      // Otherwise remove whole group
      canvas.remove(sel)
      canvas.requestRenderAll()
      e.preventDefault()
      return true
    }
    return false
  }

  const handleCopy = (e: KeyboardEvent) => {
    const sel = getActiveObject()
    const tb = getFirstTextboxFromSelection(sel)
    if (!tb) return false
    if (tb.isEditing) return false
    try {
      lastCopied = tb.toObject()
      // Record approximate absolute top-left using bounding rect
      const br = tb.getBoundingRect()
      lastCopiedAbsLT = { left: br.left, top: br.top }
      e.preventDefault()
      return true
    } catch {
      return false
    }
  }

  const handlePaste = async (e: KeyboardEvent) => {
    if (!lastCopied) return false
    try {
      // Enliven from stored JSON
      const objects = await (fabric.util.enlivenObjects as unknown as (objs: unknown[]) => Promise<fabric.Object[]>)([lastCopied])
      const obj = objects[0]
      if (!obj) return false

      // Normalize as textbox
      let tb: fabric.Textbox
      if (isTextbox(obj as AnyFabric)) {
        tb = obj as fabric.Textbox
      } else {
        // Fallback: create a new textbox from JSON props
        const o = lastCopied as Record<string, unknown>
        const textProp = typeof o['text'] === 'string' ? (o['text'] as string) : 'TEXT'
        const opts = {
          ...o,
          originX: 'left',
          originY: 'top',
          editable: true,
          evented: true,
          selectable: true,
        } as unknown as FabricTextboxOptions
        tb = new fabric.Textbox(textProp, opts)
      }

      // Offset relative to original absolute pos if available
      if (lastCopiedAbsLT) {
        tb.set({ left: lastCopiedAbsLT.left + 20, top: lastCopiedAbsLT.top + 20, originX: 'left', originY: 'top' })
      } else {
        tb.set({ left: (tb.left || 0) + 20, top: (tb.top || 0) + 20, originX: 'left', originY: 'top' })
      }

      addTextboxToCanvas(canvas, tb)
      e.preventDefault()
      return true
    } catch (err) {
      console.error('Paste failed:', err)
      return false
    }
  }

  const onKeyDown = (e: KeyboardEvent) => {
    // If focus is inside an input/textarea/contenteditable, let native behavior
    const t = e.target as HTMLElement | null
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return

    // Delete / Backspace
    if (e.key === 'Delete' || e.key === 'Backspace') {
      if (handleDelete(e)) return
    }

    // Copy (Cmd/Ctrl + C)
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'c') {
      if (handleCopy(e)) return
    }

    // Paste (Cmd/Ctrl + V)
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'v') {
      void handlePaste(e)
      return
    }
  }

  window.addEventListener('keydown', onKeyDown)

  return () => {
    window.removeEventListener('keydown', onKeyDown)
  }
}
