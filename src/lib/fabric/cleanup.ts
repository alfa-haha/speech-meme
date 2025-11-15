import * as fabric from 'fabric'
import { getBubblesFromCanvas } from '@/lib/fabric/bubble'
import { getTextboxesFromCanvas } from '@/lib/fabric/text'
import { getBubbleTextGroups, isBubbleTextGroup, ungroupObjects } from '@/lib/fabric/bind'

/**
 * Remove all bubble images from canvas while keeping any textboxes.
 * If a bubble is grouped with text, ungroup first and remove only the bubble.
 */
export function removeAllBubblesKeepText(canvas: fabric.Canvas): void {
  // First handle bubble-text groups: ungroup and remove bubble only
  const groups = getBubbleTextGroups(canvas)
  groups.forEach(group => {
    if (!isBubbleTextGroup(group)) return
    const { bubble, text } = ungroupObjects(canvas, group)
    if (bubble) canvas.remove(bubble)
    // Re-add text to ensure it's still present and selectable
    if (text && !canvas.getObjects().includes(text)) {
      canvas.add(text)
    }
  })

  // Then remove any standalone bubbles
  const bubbles = getBubblesFromCanvas(canvas)
  bubbles.forEach(b => canvas.remove(b))

  canvas.discardActiveObject()
  canvas.requestRenderAll()
}

/**
 * Remove all textboxes from canvas while keeping bubbles.
 * If a bubble is grouped with text, ungroup first and remove only the text.
 */
export function removeAllTextKeepBubbles(canvas: fabric.Canvas): void {
  // Handle bubble-text groups
  const groups = getBubbleTextGroups(canvas)
  groups.forEach(group => {
    if (!isBubbleTextGroup(group)) return
    const { bubble, text } = ungroupObjects(canvas, group)
    if (text) canvas.remove(text)
    // Re-add bubble to ensure it stays present
    if (bubble && !canvas.getObjects().includes(bubble)) {
      canvas.add(bubble)
    }
  })

  // Remove any standalone textboxes
  const tbs = getTextboxesFromCanvas(canvas)
  tbs.forEach(tb => canvas.remove(tb))

  canvas.discardActiveObject()
  canvas.requestRenderAll()
}

