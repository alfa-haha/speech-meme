'use client'

import { useRef, useEffect, useState } from 'react'
import * as fabric from 'fabric'
import { initCanvas, disposeCanvas } from '@/lib/fabric/canvas'
import { initializeUndoRedo, resetHistory } from '@/lib/fabric/undoRedo'
import { clearCanvas } from '@/lib/fabric/canvas'
import ImageDropzone from './ImageDropzone'
import Toolbar from './Toolbar'
import BottomActions from './BottomActions'

interface MemeEditorProps {
  className?: string
}

export default function MemeEditor({ className = '' }: MemeEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null)
  // const [canvasReady, setCanvasReady] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  // Initialize canvas on mount
  useEffect(() => {
    console.log('Canvas initialization useEffect triggered')
    if (!canvasRef.current) {
      console.error('Canvas ref is null')
      return
    }

    console.log('Initializing canvas with element:', canvasRef.current)

    const canvas = initCanvas(canvasRef.current, {
      width: 800,
      height: 600,
      backgroundColor: 'transparent',
      preserveObjectStacking: true,
    })

    console.log('Canvas initialized:', canvas)
    fabricCanvasRef.current = canvas
    // setCanvasReady(true)

    // Initialize undo/redo functionality
    initializeUndoRedo(canvas, {
      maxStackSize: 10,
      debounceMs: 300,
      autoSave: true
    })

    // Cleanup on unmount
    return () => {
      console.log('Cleaning up canvas')
      if (fabricCanvasRef.current) {
        disposeCanvas(fabricCanvasRef.current)
      }
    }
  }, [])

  // Handle image upload
  const handleImageUpload = async (file: File) => {
    console.log('handleImageUpload called with file:', file.name, file.type, file.size)

    if (!fabricCanvasRef.current) {
      console.error('Canvas not initialized')
      return
    }

    try {
      const imageUrl = URL.createObjectURL(file)
      console.log('Created object URL:', imageUrl)

      // For now, just set as background image
      // Later we'll use the image.ts module for proper scaling
      console.log('Starting fabric.Image.fromURL...')
      const img = await fabric.Image.fromURL(imageUrl, { crossOrigin: 'anonymous' })
      console.log('Fabric image loaded:', img)

      // Calculate scale to fit canvas (80% of container)
      const canvas = fabricCanvasRef.current!
      const canvasWidth = canvas.width!
      const canvasHeight = canvas.height!

      const imgWidth = img.width!
      const imgHeight = img.height!

      console.log('Canvas dimensions:', canvasWidth, canvasHeight)
      console.log('Image dimensions:', imgWidth, imgHeight)

      const scaleX = (canvasWidth * 0.8) / imgWidth
      const scaleY = (canvasHeight * 0.8) / imgHeight
      const scale = Math.min(scaleX, scaleY)

      console.log('Calculated scale:', scale)

      // Center the image
      const left = (canvasWidth - imgWidth * scale) / 2
      const top = (canvasHeight - imgHeight * scale) / 2

      console.log('Image position:', left, top)

      img.set({
        left,
        top,
        scaleX: scale,
        scaleY: scale,
        selectable: false,
        evented: false,
      })

      canvas.backgroundImage = img
      canvas.renderAll()

      console.log('Image set as background, rendering...')
      setImageLoaded(true)
      URL.revokeObjectURL(imageUrl)

      console.log('Image upload completed successfully')
    } catch (error) {
      console.error('Error loading image:', error)
    }
  }

  // Handle canvas operations
  const handleClearCanvas = () => {
    if (!fabricCanvasRef.current) return

    // Clear canvas and reset image loaded state
    clearCanvas(fabricCanvasRef.current)
    setImageLoaded(false)
  }

  // Handle start new with confirmation
  const handleStartNew = () => {
    if (!fabricCanvasRef.current) return

    const hasContent = fabricCanvasRef.current.getObjects().length > 0

    if (hasContent) {
      if (window.confirm('Are you sure you want to start over? This will clear all your work and cannot be undone.')) {
        handleClearCanvas()
        resetHistory()
      }
    } else {
      handleClearCanvas()
      resetHistory()
    }
  }

  return (
    <div className={`bg-dark-bg/50 border border-gray-800 rounded-2xl p-4 sm:p-6 lg:p-8 glass-effect ${className}`}>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 lg:gap-6">

        {/* Left Toolbar */}
        <div className="lg:col-span-1">
          <Toolbar
            canvas={fabricCanvasRef.current}
            imageLoaded={imageLoaded}
            onClearCanvas={handleClearCanvas}
          />
        </div>

        {/* Center Canvas Area */}
        <div className="lg:col-span-2">
          <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 min-h-[400px] lg:min-h-[500px] relative">
            {/* Canvas always rendered */}
            <div className="relative w-full flex items-center justify-center bg-gray-800/30 rounded">
              <canvas
                ref={canvasRef}
                className="border border-gray-600 rounded max-w-full max-h-full"
                style={{
                  maxHeight: '500px',
                  maxWidth: '100%'
                }}
              />
            </div>

            {/* Upload overlay - shown when no image is loaded */}
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900/80 rounded">
                <ImageDropzone onImageUpload={handleImageUpload} />
              </div>
            )}
          </div>
        </div>

        {/* Right Settings Panel (Placeholder for now) */}
        <div className="lg:col-span-1">
          <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 h-96 flex items-center justify-center">
            <p className="text-gray-text text-sm">Advanced Settings</p>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <BottomActions
        canvas={fabricCanvasRef.current}
        imageLoaded={imageLoaded}
        onClearCanvas={handleStartNew}
      />
    </div>
  )
}
