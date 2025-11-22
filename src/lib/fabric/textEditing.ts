import * as fabric from 'fabric'
import { isBubbleTextGroup, ungroupObjects } from '@/lib/fabric/bind'

function getTextboxFromTarget(target: fabric.Object | null | undefined): fabric.Textbox | null {
  if (!target) return null
  if (target.type === 'textbox' && target instanceof fabric.Textbox) return target
  if (target.type === 'group' && target instanceof fabric.Group) {
    if (!isBubbleTextGroup(target)) return null
    const t = target.getObjects().find(o => o.type === 'textbox' && o instanceof fabric.Textbox)
    return (t as fabric.Textbox) || null
  }
  return null
}

export function setupCanvasDblclickToEdit(canvas: fabric.Canvas): () => void {
  const onDblClick = (opt: fabric.TPointerEventInfo) => {
    const target = opt.target as fabric.Object | undefined
    let tb = getTextboxFromTarget(target)
    if (!tb) {
      // If double-clicked on bubble-text group, ungroup to reach textbox
      if (target && target.type === 'group' && target instanceof fabric.Group && isBubbleTextGroup(target)) {
        const res = ungroupObjects(canvas, target)
        tb = res.text
      }
    }
    if (!tb) return

    try {
      // Make sure caret is highly visible
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (tb as any).cursorColor = '#FF3B30'
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ;(tb as any).cursorWidth = 2
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ;(tb as any).cursorDuration = 600
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ;(tb as any).selectionColor = 'rgba(108,99,255,0.25)'
    } catch { /* noop */ }

    canvas.setActiveObject(tb)
    tb.enterEditing(opt.e)
    const len = (tb.text || '').length
    tb.selectionStart = len
    tb.selectionEnd = len
    tb.hiddenTextarea?.focus()
    // Force a cursor animation start immediately
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(tb as any).initDelayedCursor?.(true)
    canvas.requestRenderAll()
  }

  // Canvas-level double-click catches events even when target is a group
  canvas.on('mouse:dblclick', onDblClick)

  return () => {
    canvas.off('mouse:dblclick', onDblClick)
  }
}

/**
 * Programmatically enter editing mode on a textbox and ensure caret is visible.
 */
export function enterEditingWithCaret(textbox: fabric.Textbox, canvas?: fabric.Canvas): void {
  try {
    // Make caret and selection very visible
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (textbox as any).cursorColor = '#FF3B30'
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(textbox as any).cursorWidth = 2
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(textbox as any).cursorDuration = 600
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(textbox as any).selectionColor = 'rgba(108,99,255,0.25)'
  } catch { /* ignore */ }

  const cv = canvas || textbox.canvas
  if (cv) cv.setActiveObject(textbox)
  textbox.enterEditing()
  const len = (textbox.text || '').length
  textbox.selectionStart = len
  textbox.selectionEnd = len
  textbox.hiddenTextarea?.focus()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ;(textbox as any).initDelayedCursor?.(true)
  textbox.canvas?.requestRenderAll()
}
