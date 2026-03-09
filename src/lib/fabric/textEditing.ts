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

    beginTextboxEditing(tb, canvas, opt.e)
  }

  // Canvas-level double-click catches events even when target is a group
  canvas.on('mouse:dblclick', onDblClick)

  return () => {
    canvas.off('mouse:dblclick', onDblClick)
  }
}

function beginTextboxEditing(
  textbox: fabric.Textbox,
  canvas?: fabric.Canvas,
  domEvent?: Event
): void {
  try {
    // Make caret and selection highly visible
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(textbox as any).cursorColor = '#FF3B30'
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(textbox as any).cursorWidth = 3
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(textbox as any).cursorDelay = 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(textbox as any).cursorDuration = 700
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(textbox as any).selectionColor = 'rgba(255,106,61,0.28)'
  } catch { /* ignore */ }

  const cv = canvas || textbox.canvas
  if (cv) cv.setActiveObject(textbox)

  if (domEvent) {
    textbox.enterEditing(domEvent)
  } else {
    textbox.enterEditing()
  }

  const stabilizeCaret = () => {
    if (!textbox.isEditing) return
    const len = (textbox.text || '').length
    // Keep insertion-caret mode (no selection range), so cursor blinking remains visible.
    // Use public setters to keep hidden textarea selection synced.
    textbox.setSelectionStart(len)
    textbox.setSelectionEnd(len)
    textbox.hiddenTextarea?.focus()
    // Force cursor animation restart now that selection is collapsed.
    textbox.initDelayedCursor(true)
    textbox.renderCursorOrSelection()
    textbox.canvas?.requestRenderAll()
  }

  // Run immediately, then run again asynchronously to override Fabric's internal
  // double-click word-selection handler that may execute in the same interaction.
  stabilizeCaret()
  setTimeout(stabilizeCaret, 0)
  if (typeof window !== 'undefined') {
    window.requestAnimationFrame(() => stabilizeCaret())
  }
}

/**
 * Programmatically enter editing mode on a textbox and ensure caret is visible.
 */
export function enterEditingWithCaret(textbox: fabric.Textbox, canvas?: fabric.Canvas): void {
  beginTextboxEditing(textbox, canvas)
}
