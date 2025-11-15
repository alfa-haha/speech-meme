import * as fabric from 'fabric'

function drawIcon(ctx: CanvasRenderingContext2D, left: number, top: number, size: number, draw: (c: CanvasRenderingContext2D, x: number, y: number, s: number) => void) {
  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1
  ctx.save()
  ctx.translate(left, top)
  ctx.scale(dpr, dpr)
  draw(ctx, 0, 0, size)
  ctx.restore()
}

function deleteRender(ctx: CanvasRenderingContext2D, left: number, top: number, _styleOverride: unknown, fabricObject: fabric.Object) {
  const size = (fabricObject.cornerSize || 24)
  drawIcon(ctx, left, top, size, (c, x, y, s) => {
    const r = s / 2
    // ring
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.fillStyle = '#FF4D4F'
    c.fill()
    c.lineWidth = 2
    c.strokeStyle = '#FFFFFF'
    c.stroke()
    // X
    c.beginPath()
    c.moveTo(x - r * 0.45, y - r * 0.45)
    c.lineTo(x + r * 0.45, y + r * 0.45)
    c.moveTo(x + r * 0.45, y - r * 0.45)
    c.lineTo(x - r * 0.45, y + r * 0.45)
    c.lineWidth = 2
    c.strokeStyle = '#FFFFFF'
    c.stroke()
  })
}

function resizeRender(ctx: CanvasRenderingContext2D, left: number, top: number, _styleOverride: unknown, fabricObject: fabric.Object) {
  const size = (fabricObject.cornerSize || 24)
  drawIcon(ctx, left, top, size, (c, x, y, s) => {
    const r = s / 2
    // ring
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.fillStyle = '#1F2937' // gray-800
    c.fill()
    c.lineWidth = 2
    c.strokeStyle = '#FFFFFF'
    c.stroke()
    // resize arrows (↘️)
    c.beginPath()
    c.moveTo(x - r * 0.45, y + r * 0.1)
    c.lineTo(x + r * 0.1, y - r * 0.45)
    c.moveTo(x - r * 0.2, y + r * 0.45)
    c.lineTo(x + r * 0.45, y - r * 0.2)
    c.lineWidth = 2
    c.strokeStyle = '#FFFFFF'
    c.stroke()
  })
}

function dragRender(ctx: CanvasRenderingContext2D, left: number, top: number, _styleOverride: unknown, fabricObject: fabric.Object) {
  const size = (fabricObject.cornerSize || 24)
  drawIcon(ctx, left, top, size, (c, x, y, s) => {
    const r = s / 2
    // ring
    c.beginPath()
    c.arc(x, y, r, 0, Math.PI * 2)
    c.fillStyle = '#2563EB' // blue-600
    c.fill()
    c.lineWidth = 2
    c.strokeStyle = '#FFFFFF'
    c.stroke()
    // cross arrows indicating drag
    c.beginPath()
    c.moveTo(x, y - r * 0.55)
    c.lineTo(x, y + r * 0.55)
    c.moveTo(x - r * 0.55, y)
    c.lineTo(x + r * 0.55, y)
    c.lineWidth = 2
    c.strokeStyle = '#FFFFFF'
    c.stroke()
  })
}

function deleteHandler(_eventData: fabric.TPointerEvent, transform: fabric.Transform, x: number, y: number) {
  void x; void y
  const target = transform.target
  const canvas = target.canvas
  if (canvas) {
    canvas.remove(target)
    canvas.requestRenderAll()
  }
  return true
}

export function attachTextboxControls(_canvas: fabric.Canvas, textbox: fabric.Textbox): void {
  // Allow selection and borders
  textbox.set({ hasControls: true, hasBorders: true, lockScalingFlip: true })

  // Only show TR (delete) and BR (resize)
  textbox.setControlsVisibility({
    tl: false, tml: false, ml: false, mbl: false,
    bl: false, mt: false, mr: false, mb: false,
    tr: true, mtr: false, br: true
  } as unknown as Record<string, boolean>)

  // Define delete (top-right)
  const del = new fabric.Control({
    x: 0.5,
    y: -0.5,
    offsetX: 0,
    offsetY: 0,
    cursorStyle: 'pointer',
    mouseUpHandler: deleteHandler,
    render: deleteRender,
    sizeX: 26,
    sizeY: 26
  })

  // Define resize (bottom-right)
  // Behavior: change width only (no vertical scale) to let user extend single-line length
  const resize = new fabric.Control({
    x: 0.5,
    y: 0.5,
    offsetX: 0,
    offsetY: 0,
    cursorStyle: 'e-resize',
    actionName: 'changeWidth',
    // Use Fabric built-in changeWidth handler to adjust textbox.width
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    actionHandler: (fabric.controlsUtils as any).changeWidth,
    render: resizeRender,
    sizeX: 26,
    sizeY: 26
  })

  // Apply custom controls on object
  // Preserve any other controls, but override tr/br
  const controls = textbox.controls
  controls.tr = del
  controls.br = resize
  textbox.controls = controls

  textbox.canvas?.requestRenderAll()
}

/**
 * Single-click to enter edit mode (caret at end) while allowing click-drag to move.
 */
export function attachTextboxClickToEdit(textbox: fabric.Textbox): void {
  // Hover shows move cursor for drag
  textbox.set({ hoverCursor: 'move' })

  const enterEdit = () => {
    if (!textbox.canvas) return
    textbox.canvas.setActiveObject(textbox)
    // Configure visible caret + selection highlight for clear editing feedback
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (textbox as any).cursorColor = '#FF3B30' // vivid red/orange caret
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ;(textbox as any).cursorWidth = 2
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ;(textbox as any).cursorDuration = 600 // ms blink rate
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ;(textbox as any).selectionColor = 'rgba(108,99,255,0.25)'
    } catch { /* ignore */ }
    textbox.enterEditing()
    const len = (textbox.text || '').length
    textbox.selectionStart = len
    textbox.selectionEnd = len
    textbox.hiddenTextarea?.focus()
    textbox.canvas.requestRenderAll()
  }

  // Prefer object double-click event; also attach canvas variant defensively
  // Some Fabric versions emit 'mousedblclick' on object, others 'mouse:dblclick' on canvas
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  textbox.on('mousedblclick' as any, () => enterEdit())
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  textbox.on('mouse:dblclick' as any, () => enterEdit())
}
