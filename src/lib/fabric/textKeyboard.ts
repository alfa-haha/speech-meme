import * as fabric from 'fabric'
import { isBubbleTextGroup, ungroupObjects } from '@/lib/fabric/bind'

type AnyFabric = fabric.Object | fabric.Textbox | fabric.Group

function isTextbox(obj: AnyFabric | null | undefined): obj is fabric.Textbox {
  return !!obj && obj.type === 'textbox' && obj instanceof fabric.Textbox
}

export function setupTextKeyboardShortcuts(canvas: fabric.Canvas): () => void {
  if (typeof window === 'undefined') return () => {}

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

  const onKeyDown = (e: KeyboardEvent) => {
    // If focus is inside an input/textarea/contenteditable, let native behavior
    const t = e.target as HTMLElement | null
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return

    // Delete / Backspace
    if (e.key === 'Delete' || e.key === 'Backspace') {
      if (handleDelete(e)) return
    }
  }

  window.addEventListener('keydown', onKeyDown)

  return () => {
    window.removeEventListener('keydown', onKeyDown)
  }
}
