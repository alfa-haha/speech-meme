import * as fabric from 'fabric'

export interface ImageLoadOptions {
  maxWidth?: number
  maxHeight?: number
  scaleMode?: 'contain' | 'cover' | 'fill'
  opacity?: number
  selectable?: boolean
  evented?: boolean
}

/**
 * Load and scale image to fit canvas dimensions
 */
export async function loadImageToCanvas(
  canvas: fabric.Canvas,
  imageUrl: string,
  options: ImageLoadOptions = {}
): Promise<fabric.Image> {
  const {
    maxWidth = canvas.width! * 0.8,
    maxHeight = canvas.height! * 0.8,
    scaleMode = 'contain',
    opacity = 1,
    selectable = false,
    evented = false
  } = options

  return new Promise((resolve, reject) => {
    fabric.Image.fromURL(imageUrl, { crossOrigin: 'anonymous' }, (img: fabric.Image) => {
      if (!img) {
        reject(new Error('Failed to load image'))
        return
      }

      // Get original dimensions
      const originalWidth = img.width!
      const originalHeight = img.height!

      let scaleX = 1
      let scaleY = 1

      // Calculate scale based on mode
      switch (scaleMode) {
        case 'contain':
          // Scale to fit within bounds while maintaining aspect ratio
          scaleX = maxWidth / originalWidth
          scaleY = maxHeight / originalHeight
          const containScale = Math.min(scaleX, scaleY)
          scaleX = scaleY = containScale
          break

        case 'cover':
          // Scale to cover bounds while maintaining aspect ratio
          scaleX = maxWidth / originalWidth
          scaleY = maxHeight / originalHeight
          const coverScale = Math.max(scaleX, scaleY)
          scaleX = scaleY = coverScale
          break

        case 'fill':
          // Scale to fill bounds (may distort aspect ratio)
          scaleX = maxWidth / originalWidth
          scaleY = maxHeight / originalHeight
          break
      }

      // Apply transformations
      img.set({
        scaleX,
        scaleY,
        opacity,
        selectable,
        evented,
        originX: 'center',
        originY: 'center',
      })

      // Center the image on canvas
      const canvasWidth = canvas.width!
      const canvasHeight = canvas.height!
      img.left = canvasWidth / 2
      img.top = canvasHeight / 2

      resolve(img)
    })
  })
}

/**
 * Set background image with proper scaling
 */
export async function setBackgroundImage(
  canvas: fabric.Canvas,
  imageUrl: string,
  options: ImageLoadOptions = {}
): Promise<void> {
  try {
    const img = await loadImageToCanvas(canvas, imageUrl, {
      ...options,
      selectable: false,
      evented: false,
    })

    canvas.backgroundImage = img
  canvas.renderAll()
  } catch (error) {
    console.error('Error setting background image:', error)
    throw error
  }
}

/**
 * Add image as foreground object
 */
export async function addImageObject(
  canvas: fabric.Canvas,
  imageUrl: string,
  options: ImageLoadOptions = {}
): Promise<fabric.Image> {
  try {
    const img = await loadImageToCanvas(canvas, imageUrl, {
      ...options,
      selectable: true,
      evented: true,
    })

    canvas.add(img)
    canvas.setActiveObject(img)
    canvas.renderAll()

    return img
  } catch (error) {
    console.error('Error adding image object:', error)
    throw error
  }
}

/**
 * Create image from file
 */
export function createImageFromFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Invalid file type'))
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      if (result) {
        resolve(result)
      } else {
        reject(new Error('Failed to read file'))
      }
    }
    reader.onerror = () => reject(new Error('Failed to read file'))
    reader.readAsDataURL(file)
  })
}

/**
 * Validate image file
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  // Check file type
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Invalid file type. Please upload JPG, PNG, or WEBP images only.'
    }
  }

  // Check file size (5MB limit)
  const maxSize = 5 * 1024 * 1024 // 5MB in bytes
  if (file.size > maxSize) {
    return {
      valid: false,
      error: 'File size too large. Please upload images smaller than 5MB.'
    }
  }

  return { valid: true }
}

/**
 * Get image dimensions from URL
 */
export async function getImageDimensions(imageUrl: string): Promise<{
  width: number
  height: number
}> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      resolve({
        width: img.naturalWidth,
        height: img.naturalHeight
      })
    }
    img.onerror = () => reject(new Error('Failed to load image'))
    img.src = imageUrl
  })
}

/**
 * Calculate optimal scale for image to fit container
 */
export function calculateOptimalScale(
  imageWidth: number,
  imageHeight: number,
  containerWidth: number,
  containerHeight: number,
  mode: 'contain' | 'cover' | 'fill' = 'contain'
): { scaleX: number; scaleY: number } {
  const scaleX = containerWidth / imageWidth
  const scaleY = containerHeight / imageHeight

  switch (mode) {
    case 'contain':
      const containScale = Math.min(scaleX, scaleY)
      return { scaleX: containScale, scaleY: containScale }

    case 'cover':
      const coverScale = Math.max(scaleX, scaleY)
      return { scaleX: coverScale, scaleY: coverScale }

    case 'fill':
      return { scaleX, scaleY }

    default:
      return { scaleX: 1, scaleY: 1 }
  }
}
