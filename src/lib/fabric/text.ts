import * as fabric from 'fabric'

export interface TextboxOptions {
  left?: number
  top?: number
  width?: number
  fontSize?: number
  fontFamily?: string
  fill?: string
  textAlign?: 'left' | 'center' | 'right'
  lineHeight?: number
  charLimit?: number
}

/**
 * Add editable textbox to canvas
 */
export function addTextbox(
  canvas: fabric.Canvas,
  text = 'Type here...',
  options: TextboxOptions = {}
): fabric.Textbox {
  const {
    left = 140,
    top = 140,
    width = 220,
    fontSize = 24,
    fontFamily = 'Inter, system-ui, sans-serif',
    fill = '#000000',
    textAlign = 'left',
    lineHeight = 1.2,
    charLimit = 120
  } = options

  const textbox = new fabric.Textbox(text, {
    left,
    top,
    width,
    fontFamily,
    fontSize,
    lineHeight,
    fill,
    textAlign,
    editable: true,
    selectable: true,
    // Styling
    cornerStyle: 'circle',
    cornerSize: 8,
    cornerColor: '#6C63FF',
    cornerStrokeColor: '#ffffff',
    borderColor: '#6C63FF',
    transparentCorners: false,
    borderOpacityWhenMoving: 0.8,
    // Text overflow behavior
    splitByGrapheme: false,
    originX: 'left',
    originY: 'top'
  })

  // Character limit handling and text cleaning
  let previousText = text
  let showLimitWarning = false

  textbox.on('changed', function() {
    const currentText = textbox.text || ''

    // Clean control characters from input
    const cleanedText = cleanText(currentText)

    // If cleaning removed characters, update the textbox
    if (cleanedText !== currentText) {
      textbox.text = cleanedText
      previousText = cleanedText
      canvas.renderAll()
      return
    }

    // Check if text exceeds character limit
    if (cleanedText.length > charLimit) {
      // Truncate to character limit
      const truncatedText = cleanedText.substring(0, charLimit)
      textbox.text = truncatedText
      canvas.renderAll()

      // Show warning (only once per overflow event)
      if (!showLimitWarning) {
        showLimitWarning = true
        console.warn(`Text limited to ${charLimit} characters. Text was truncated.`)

        // Create a temporary visual indicator
        showTextLimitWarning(canvas, textbox)

        // Reset warning flag after a delay
        setTimeout(() => {
          showLimitWarning = false
        }, 3000)
      }

      previousText = truncatedText
    } else {
      previousText = cleanedText
      showLimitWarning = false // Reset warning when text is within limit
    }
  })

  // Handle paste events specifically
  textbox.on('paste', function(e) {
    // Get pasted text from clipboard
    const pastedText = e.e.clipboardData?.getData('text/plain') || ''

    // Validate and clean the pasted text
    const validation = validateAndCleanText(pastedText, charLimit)

    if (!validation.valid && validation.truncated) {
      console.warn(`Pasted text was truncated to ${charLimit} characters`)
    }
  })

  // Add to canvas and set as active
  canvas.add(textbox)
  canvas.setActiveObject(textbox)
  canvas.renderAll()

  // Enter editing mode immediately
  textbox.enterEditing()
  textbox.selectAll()

  return textbox
}

/**
 * Update textbox properties
 */
export function updateTextboxProperties(
  textbox: fabric.Textbox,
  properties: Partial<fabric.ITextboxOptions>
): void {
  textbox.set(properties)
  textbox.canvas?.renderAll()
}

/**
 * Get all textboxes from canvas
 */
export function getTextboxesFromCanvas(canvas: fabric.Canvas): fabric.Textbox[] {
  return canvas.getObjects().filter(obj =>
    obj.type === 'textbox' && obj instanceof fabric.Textbox
  ) as fabric.Textbox[]
}

/**
 * Remove textbox from canvas
 */
export function removeTextbox(canvas: fabric.Canvas, textbox: fabric.Textbox): void {
  canvas.remove(textbox)
  canvas.renderAll()
}

/**
 * Clean text input (remove control characters)
 */
export function cleanText(text: string): string {
  return text.replace(/[\u0000-\u001F\u007F]/g, ' ').trim()
}

/**
 * Validate text length and return cleaned version
 */
export function validateAndCleanText(
  text: string,
  maxLength: number = 120
): { valid: boolean; cleaned: string; truncated?: boolean } {
  const cleaned = cleanText(text)

  if (cleaned.length <= maxLength) {
    return { valid: true, cleaned }
  }

  return {
    valid: false,
    cleaned: cleaned.substring(0, maxLength),
    truncated: true
  }
}

/**
 * Set textbox font size while maintaining aspect ratio
 */
export function setTextboxFontSize(textbox: fabric.Textbox, fontSize: number): void {
  textbox.set('fontSize', fontSize)
  textbox.canvas?.renderAll()
}

/**
 * Set textbox color
 */
export function setTextboxColor(textbox: fabric.Textbox, color: string): void {
  textbox.set('fill', color)
  textbox.canvas?.renderAll()
}

/**
 * Set textbox alignment
 */
export function setTextboxAlignment(textbox: fabric.Textbox, alignment: 'left' | 'center' | 'right'): void {
  textbox.set('textAlign', alignment)
  textbox.canvas?.renderAll()
}

/**
 * Set textbox font family
 */
export function setTextboxFontFamily(textbox: fabric.Textbox, fontFamily: string): void {
  textbox.set('fontFamily', fontFamily)
  textbox.canvas?.renderAll()
}

/**
 * Show a temporary warning indicator for text limit
 */
function showTextLimitWarning(canvas: fabric.Canvas, textbox: fabric.Textbox): void {
  // Create a temporary text object as warning
  const warningText = new fabric.Text(`⚠️ Text limit (${textbox.text?.length || 0}/120)`, {
    left: textbox.left || 0,
    top: (textbox.top || 0) - 30, // Position above the textbox
    fontSize: 12,
    fill: '#ff6b6b',
    fontFamily: 'Inter, system-ui, sans-serif',
    originX: 'center',
    originY: 'center',
    selectable: false,
    evented: false,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: 4,
    borderRadius: 4
  })

  canvas.add(warningText)
  canvas.renderAll()

  // Remove warning after 3 seconds
  setTimeout(() => {
    canvas.remove(warningText)
    canvas.renderAll()
  }, 3000)
}

/**
 * Enhanced text validation with detailed feedback
 */
export function validateTextWithFeedback(
  text: string,
  maxLength: number = 120
): {
  isValid: boolean
  cleanedText: string
  warnings: string[]
  truncated: boolean
  controlCharsRemoved: boolean
} {
  const warnings: string[] = []
  const originalLength = text.length

  // Clean control characters
  const cleanedText = cleanText(text)
  const controlCharsRemoved = cleanedText.length !== originalLength

  if (controlCharsRemoved) {
    warnings.push('Control characters were removed from the text')
  }

  // Check length
  const truncated = cleanedText.length > maxLength
  let finalText = cleanedText

  if (truncated) {
    finalText = cleanedText.substring(0, maxLength)
    warnings.push(`Text was truncated to ${maxLength} characters (was ${cleanedText.length})`)
  }

  return {
    isValid: !truncated && !controlCharsRemoved,
    cleanedText: finalText,
    warnings,
    truncated,
    controlCharsRemoved
  }
}

/**
 * Process pasted text with comprehensive validation
 */
export function processPastedText(
  pastedText: string,
  maxLength: number = 120
): { processedText: string; warnings: string[] } {
  const validation = validateTextWithFeedback(pastedText, maxLength)

  // Log warnings to console
  validation.warnings.forEach(warning => {
    console.warn('Text processing warning:', warning)
  })

  return {
    processedText: validation.cleanedText,
    warnings: validation.warnings
  }
}