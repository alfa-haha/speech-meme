import * as fabric from 'fabric'

/**
 * Group bubble and text together for linked movement and scaling
 */
export function groupBubbleText(
  canvas: fabric.Canvas,
  bubble: fabric.Image,
  text: fabric.Textbox
): fabric.Group {
  // Ensure both objects are selected
  canvas.discardActiveObject()
  canvas.setActiveObject(bubble)
  canvas.setActiveObject(text)

  // Calculate group position (center of bubble)
  const groupLeft = bubble.left || 0
  const groupTop = bubble.top || 0

  // Create group with proper origin points
  const group = new fabric.Group([bubble, text], {
    left: groupLeft,
    top: groupTop,
    originX: 'center',
    originY: 'center',
    // Enable group controls
    selectable: true,
    cornerStyle: 'circle',
    cornerSize: 8,
    cornerColor: '#6C63FF',
    cornerStrokeColor: '#ffffff',
    borderColor: '#6C63FF',
    transparentCorners: false,
    borderOpacityWhenMoving: 0.8,
  })

  // Remove individual objects and add group
  canvas.remove(bubble)
  canvas.remove(text)
  canvas.add(group)
  canvas.setActiveObject(group)
  canvas.renderAll()

  return group
}

/**
 * Ungroup objects back to individual bubble and text
 */
export function ungroupObjects(canvas: fabric.Canvas, group: fabric.Group): {
  bubble: fabric.Image | null
  text: fabric.Textbox | null
} {
  // Store original objects
  const objects = group.getObjects()
  let bubble: fabric.Image | null = null
  let text: fabric.Textbox | null = null

  // Restore objects to individual state
  group._restoreObjectsState()

  // Remove group and add individual objects back
  canvas.remove(group)

  objects.forEach(obj => {
    if (obj.type === 'image' && obj instanceof fabric.Image) {
      bubble = obj
      canvas.add(obj)
    } else if (obj.type === 'textbox' && obj instanceof fabric.Textbox) {
      text = obj
      canvas.add(obj)
    }
  })

  canvas.renderAll()

  return { bubble, text }
}

/**
 * Check if objects can be grouped (one bubble and one text)
 */
export function canGroupObjects(canvas: fabric.Canvas): boolean {
  const activeObjects = canvas.getActiveObjects()

  if (activeObjects.length !== 2) return false

  const hasBubble = activeObjects.some(obj => {
    if (obj.type !== 'image' || !(obj instanceof fabric.Image)) return false
    const el = obj.getElement()
    const src = (el as HTMLImageElement)?.src || ''
    return typeof src === 'string' && src.includes('/bubbles/')
  })

  const hasText = activeObjects.some(obj =>
    obj.type === 'textbox' &&
    obj instanceof fabric.Textbox
  )

  return hasBubble && hasText
}

/**
 * Get all bubble-text groups from canvas
 */
export function getBubbleTextGroups(canvas: fabric.Canvas): fabric.Group[] {
  return canvas.getObjects().filter(obj => {
    if (obj.type !== 'group' || !(obj instanceof fabric.Group)) return false

    const objects = obj.getObjects()
    const hasBubble = objects.some(o => {
      if (o.type !== 'image' || !(o instanceof fabric.Image)) return false
      const el = o.getElement()
      const src = (el as HTMLImageElement)?.src || ''
      return typeof src === 'string' && src.includes('/bubbles/')
    })
    const hasText = objects.some(o =>
      o.type === 'textbox' &&
      o instanceof fabric.Textbox
    )

    return hasBubble && hasText
  }) as fabric.Group[]
}

/**
 * Auto-group bubble and text when they are positioned close to each other
 */
export function autoGroupNearbyObjects(canvas: fabric.Canvas, threshold: number = 50): fabric.Group | null {
  const objects = canvas.getObjects()
  const bubbles = objects.filter(obj => {
    if (obj.type !== 'image' || !(obj instanceof fabric.Image)) return false
    const el = obj.getElement()
    const src = (el as HTMLImageElement)?.src || ''
    return typeof src === 'string' && src.includes('/bubbles/')
  }) as fabric.Image[]

  const textboxes = objects.filter(obj =>
    obj.type === 'textbox' &&
    obj instanceof fabric.Textbox
  ) as fabric.Textbox[]

  // Find closest bubble-text pair
  let closestPair: { bubble: fabric.Image; text: fabric.Textbox; distance: number } | null = null
  let minDistance = threshold

  bubbles.forEach(bubble => {
    textboxes.forEach(text => {
      const dx = (bubble.left || 0) - (text.left || 0)
      const dy = (bubble.top || 0) - (text.top || 0)
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance < minDistance) {
        minDistance = distance
        closestPair = { bubble, text, distance }
      }
    })
  })

  if (closestPair) {
    return groupBubbleText(canvas, closestPair.bubble, closestPair.text)
  }

  return null
}

/**
 * Check if a group is a bubble-text group
 */
export function isBubbleTextGroup(group: fabric.Group): boolean {
  const objects = group.getObjects()

  if (objects.length !== 2) return false

  const hasBubble = objects.some(obj => {
    if (obj.type !== 'image' || !(obj instanceof fabric.Image)) return false
    const el = obj.getElement()
    const src = (el as HTMLImageElement)?.src || ''
    return typeof src === 'string' && src.includes('/bubbles/')
  })

  const hasText = objects.some(obj =>
    obj.type === 'textbox' &&
    obj instanceof fabric.Textbox
  )

  return hasBubble && hasText
}

/**
 * Group selected objects if they form a valid bubble-text pair
 */
export function groupSelectedObjects(canvas: fabric.Canvas): fabric.Group | null {
  if (!canGroupObjects(canvas)) return null

  const activeObjects = canvas.getActiveObjects()
  let bubble: fabric.Image | null = null
  let text: fabric.Textbox | null = null

  activeObjects.forEach(obj => {
    if (obj.type === 'image' && obj instanceof fabric.Image) {
      bubble = obj
    } else if (obj.type === 'textbox' && obj instanceof fabric.Textbox) {
      text = obj
    }
  })

  if (bubble && text) {
    return groupBubbleText(canvas, bubble, text)
  }

  return null
}
