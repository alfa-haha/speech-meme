import * as fabric from 'fabric'
import { isBubbleTextGroup, ungroupObjects } from '@/lib/fabric/bind'

type TextboxWithCaretMeta = {
  smDomCaretBound?: boolean
  inCompositionMode?: boolean
}

type DomCaretState = {
  el: HTMLDivElement
  timerId: number
}

const domCaretByTextbox = new WeakMap<fabric.Textbox, DomCaretState>()

function ensureDomCaretStyle(): void {
  if (typeof document === 'undefined') return
  if (document.getElementById('sm-dom-caret-style')) return
  const style = document.createElement('style')
  style.id = 'sm-dom-caret-style'
  style.textContent = `
@keyframes smDomCaretBlink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}`
  document.head.appendChild(style)
}

function cleanupDomCaret(textbox: fabric.Textbox): void {
  const state = domCaretByTextbox.get(textbox)
  if (!state) return
  window.clearInterval(state.timerId)
  state.el.remove()
  domCaretByTextbox.delete(textbox)
}

function syncDomCaret(textbox: fabric.Textbox): void {
  const state = domCaretByTextbox.get(textbox)
  if (!state) return
  const textarea = textbox.hiddenTextarea
  const meta = textbox as fabric.Textbox & TextboxWithCaretMeta
  if (!textarea || !textbox.isEditing) {
    state.el.style.display = 'none'
    return
  }

  // Cursor should only be visible when selection is collapsed.
  if (textbox.selectionStart !== textbox.selectionEnd || Boolean(meta.inCompositionMode)) {
    state.el.style.display = 'none'
    return
  }

  const leftPx = Number.parseFloat(textarea.style.left || '0')
  const topPx = Number.parseFloat(textarea.style.top || '0')
  const charH = Math.max(12, Number.parseFloat(textarea.style.paddingTop || '18'))

  state.el.style.display = 'block'
  state.el.style.left = `${Math.round(leftPx)}px`
  // Hidden textarea top points near cursor baseline; shift up by character height.
  state.el.style.top = `${Math.round(topPx - charH)}px`
  state.el.style.height = `${Math.round(charH)}px`
}

function mountDomCaret(textbox: fabric.Textbox): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return
  ensureDomCaretStyle()
  cleanupDomCaret(textbox)

  const caret = document.createElement('div')
  caret.setAttribute('data-sm-dom-caret', '1')
  caret.style.position = 'absolute'
  caret.style.pointerEvents = 'none'
  caret.style.zIndex = '2147483647'
  caret.style.width = '2px'
  caret.style.background = '#FF3B30'
  caret.style.borderRadius = '1px'
  caret.style.animation = 'smDomCaretBlink 1s step-end infinite'
  caret.style.display = 'none'
  document.body.appendChild(caret)

  const timerId = window.setInterval(() => syncDomCaret(textbox), 50)
  domCaretByTextbox.set(textbox, { el: caret, timerId })

  const meta = textbox as fabric.Textbox & TextboxWithCaretMeta
  if (!meta.smDomCaretBound) {
    meta.smDomCaretBound = true
    textbox.on('editing:exited', () => cleanupDomCaret(textbox))
    textbox.on('removed', () => cleanupDomCaret(textbox))
  }

  syncDomCaret(textbox)
}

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
  domEvent?: fabric.TPointerEvent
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
  mountDomCaret(textbox)
}

/**
 * Programmatically enter editing mode on a textbox and ensure caret is visible.
 */
export function enterEditingWithCaret(textbox: fabric.Textbox, canvas?: fabric.Canvas): void {
  beginTextboxEditing(textbox, canvas)
}
