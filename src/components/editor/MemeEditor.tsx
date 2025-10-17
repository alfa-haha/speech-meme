'use client'

import { useRef, useEffect, useState } from 'react'
import * as fabric from 'fabric'
import { initCanvas, disposeCanvas } from '@/lib/fabric/canvas'
import ImageDropzone from './ImageDropzone'
import Toolbar from './Toolbar'

interface MemeEditorProps {
  className?: string
}

export default function MemeEditor({ className = '' }: MemeEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null)
  const [canvasReady, setCanvasReady] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  // Initialize canvas on mount
  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = initCanvas(canvasRef.current, {
      width: 800,
      height: 600,
      backgroundColor: 'transparent',
      preserveObjectStacking: true,
    })

    fabricCanvasRef.current = canvas
    setCanvasReady(true)

    // Cleanup on unmount
    return () => {
      if (fabricCanvasRef.current) {
        disposeCanvas(fabricCanvasRef.current)
      }
    }
  }, [])

  // Handle image upload
  const handleImageUpload = async (file: File) => {
    if (!fabricCanvasRef.current) return

    try {
      const imageUrl = URL.createObjectURL(file)

      // For now, just set as background image
      // Later we'll use the image.ts module for proper scaling
      await new Promise<void>((resolve, reject) => {
        fabric.Image.fromURL(imageUrl, { crossOrigin: 'anonymous' }, (img: fabric.Image) => {
          if (!img) {
            reject(new Error('Failed to load image'))
            return
          }

          // Calculate scale to fit canvas (80% of container)
          const canvas = fabricCanvasRef.current!
          const canvasWidth = canvas.width!
          const canvasHeight = canvas.height!

          const imgWidth = img.width!
          const imgHeight = img.height!

          const scaleX = (canvasWidth * 0.8) / imgWidth
          const scaleY = (canvasHeight * 0.8) / imgHeight
          const scale = Math.min(scaleX, scaleY)

          // Center the image
          const left = (canvasWidth - imgWidth * scale) / 2
          const top = (canvasHeight - imgHeight * scale) / 2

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

          setImageLoaded(true)
          URL.revokeObjectURL(imageUrl)
          resolve()
        })
      })
    } catch (error) {
      console.error('Error loading image:', error)
    }
  }

  // Handle canvas operations
  const handleClearCanvas = () => {
    if (!fabricCanvasRef.current) return

    fabricCanvasRef.current.clear()
    fabricCanvasRef.current.backgroundColor = 'transparent'
    fabricCanvasRef.current.renderAll()
    setImageLoaded(false)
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
          <div className="bg-gray-800/30 rounded-lg p-4 min-h-[400px] lg:min-h-[500px] flex items-center justify-center relative">
            {!imageLoaded ? (
              <ImageDropzone onImageUpload={handleImageUpload} />
            ) : (
              <div className="relative w-full h-full flex items-center justify-center">
                <canvas
                  ref={canvasRef}
                  className="border border-gray-600 rounded max-w-full max-h-full"
                  style={{
                    maxHeight: '500px',
                    maxWidth: '100%'
                  }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Settings Panel (Placeholder for now) */}
        <div className="lg:col-span-1">
          <div className="bg-gray-800/50 rounded-lg p-4 h-96 flex items-center justify-center">
            <p className="text-gray-text text-sm">Advanced Settings</p>
          </div>
        </div>
      </div>

      {/* Bottom Actions (Placeholder for now) */}
      <div className="mt-6 flex justify-center">
        <div className="flex gap-3">
          <button
            className="px-6 py-2 bg-primary hover:bg-primary-hover text-white rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!imageLoaded}
          >
            Generate
          </button>
          <button
            className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-gray-text rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!imageLoaded}
          >
            Copy
          </button>
          <button
            className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-gray-text rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={!imageLoaded}
          >
            Download
          </button>
          <button
            className="px-6 py-2 border border-gray-600 hover:border-gray-500 text-gray-text hover:text-light-text rounded-lg font-medium transition-colors duration-200"
            onClick={handleClearCanvas}
          >
            Start New
          </button>
        </div>
      </div>
    </div>
  )
}