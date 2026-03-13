'use client'

import { useRef, useEffect, useState } from 'react'
import * as fabric from 'fabric'
import { initCanvas, disposeCanvas, clearCanvas } from '@/lib/fabric/canvas'
import { initializeUndoRedo } from '@/lib/fabric/undoRedo'
import { setupCanvasDblclickToEdit } from '@/lib/fabric/textEditing'
import { setupTextKeyboardShortcuts } from '@/lib/fabric/textKeyboard'
import { createImageFromFile, setBackgroundImage } from '@/lib/fabric/image'
import { autoGroupNearbyObjects } from '@/lib/fabric/bind'
import ImageDropzone from './ImageDropzone'
import Toolbar from './Toolbar'
import { Type } from 'lucide-react'
import { useIsSmallScreen } from '@/lib/hooks/useMedia'
import { trackEditorEvent } from '@/lib/metrics/events'
import { applyExampleTemplate } from '@/lib/content/applyExampleTemplate'
import type { ExampleTemplate } from '@/lib/content/examples'

interface MemeEditorProps {
  className?: string
  initialTemplate?: ExampleTemplate
}

export default function MemeEditor({ className = '', initialTemplate }: MemeEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fabricCanvasRef = useRef<fabric.Canvas | null>(null)
  const [canvasReady, setCanvasReady] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [activeTab, setActiveTab] = useState<'bubble' | 'text'>('bubble')
  const isSmallScreen = useIsSmallScreen(true)
  // Tools panel is always visible; no mobile auto-collapse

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
    setCanvasReady(true)

    // Initialize undo/redo functionality
    initializeUndoRedo(canvas, {
      maxStackSize: 10,
      debounceMs: 300,
      autoSave: true
    })

    // Keyboard shortcuts for text templates: copy, paste, delete/backspace
    const cleanupTextShortcuts = setupTextKeyboardShortcuts(canvas)

    const handleObjectInteraction = () => {
      autoGroupNearbyObjects(canvas, 60)
    }

    canvas.on('object:modified', handleObjectInteraction)
    canvas.on('object:moving', handleObjectInteraction)

    // Canvas-level double click to enter text editing (ensures caret visible)
    const cleanupDblclick = setupCanvasDblclickToEdit(canvas)

    // Cleanup on unmount
    return () => {
      console.log('Cleaning up canvas')
       canvas.off('object:modified', handleObjectInteraction)
       canvas.off('object:moving', handleObjectInteraction)
      if (fabricCanvasRef.current) {
        disposeCanvas(fabricCanvasRef.current)
      }
      setCanvasReady(false)
      try { cleanupDblclick() } catch { /* ignore */ }
      // Cleanup keyboard listeners
      try { cleanupTextShortcuts() } catch { /* ignore */ }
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
      setUploading(true)
      trackEditorEvent('upload_start', {
        file_type: file.type,
      })
      const canvas = fabricCanvasRef.current
      if (!canvas) return

      const dataUrl = await createImageFromFile(file)
      await setBackgroundImage(canvas, dataUrl, {
        // Canvas already equals the white frame after resize; no extra margin required here
        maxWidth: canvas.width ?? undefined,
        maxHeight: canvas.height ?? undefined,
        scaleMode: 'contain',
        selectable: false,
        evented: false,
        fitMarginPx: 0
      })

      console.log('Image set as background, rendering...')
      setImageLoaded(true)
      trackEditorEvent('upload_success', {
        file_type: file.type,
      })
      console.log('Image upload completed successfully')
    } catch (error) {
      console.error('Error loading image:', error)
    } finally {
      setUploading(false)
    }
  }

  // Handle canvas operations
  const handleClearCanvas = () => {
    if (!fabricCanvasRef.current) return

    // Clear canvas and reset image loaded state
    clearCanvas(fabricCanvasRef.current)
    setImageLoaded(false)
  }

  useEffect(() => {
    if (!canvasReady || !fabricCanvasRef.current || !initialTemplate) return

    let cancelled = false

    const loadTemplate = async () => {
      try {
        await applyExampleTemplate(fabricCanvasRef.current!, initialTemplate)
        if (!cancelled) {
          setImageLoaded(true)
        }
      } catch (error) {
        console.error('Failed to apply example template:', error)
      }
    }

    void loadTemplate()

    return () => {
      cancelled = true
    }
  }, [canvasReady, initialTemplate])

  
  return (
    <div className={`${className}`}>
      {/* Tools & Settings header (always visible) */}
      <div className="lg:hidden mb-4 flex justify-between items-center">
        <h2 className="text-lg font-semibold gradient-text">Tools & Settings</h2>
      </div>

      {/* Main Editor Grid - Two-Column Layout 4:6 (preview left, tools right) */}
      <div className="grid grid-cols-1 gap-4 lg:gap-8 items-start lg:grid-cols-[4fr_6fr]">

        {/* Left: Preview / Canvas (always visible; shows upload overlay until image is loaded) */}
        <div className={`min-w-0 sticky top-0 z-10 lg:static`}>
          <div className="relative w-full h-[420px] lg:h-[560px] rounded-xl border-2 border-dashed border-gray-600 bg-gray-900/50 overflow-hidden" style={{ padding: '1.5rem' }}>
            {/* Visual light gray background (keeps exports transparent) */}
            <div aria-hidden className="absolute inset-0 m-6 rounded-xl bg-gray-200 z-0 pointer-events-none" />

            {/* White-frame wrapper: make it the canvas container so sizing uses white area, not dashed box */}
            <div className="absolute inset-0 m-6 rounded-xl overflow-hidden z-10 flex items-center justify-center" data-canvas-frame>
              {/* Canvas - Always rendered */}
              <canvas
                ref={canvasRef}
                className={`relative rounded-lg shadow-lg transition-opacity duration-300 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />

              {/* Upload overlay - Shown when no image is loaded (mobile & desktop) */}
              {!imageLoaded && (
                <div className="absolute inset-0 rounded-xl overflow-hidden flex items-center justify-center z-20 white-surface">
                  <ImageDropzone onImageUpload={handleImageUpload} loading={uploading} />
                </div>
              )}
            </div>
          </div>

          {/* Hint under preview: only when Caption tab is active */}
          {activeTab === 'text' && (
            <div className="mt-3 text-xs sm:text-sm text-gray-200/90 flex items-center gap-3 px-3 py-2 rounded-md border border-white/10 bg-white/5">
              <Type className="w-4 h-4 shrink-0 opacity-90" />
              <span>
                {isSmallScreen
                  ? 'Caption text box: Drag to move; pinch to resize; double-tap to edit.'
                  : 'Caption text box: Click and drag to move; drag corners to resize; double-click to edit.'}
              </span>
            </div>
          )}
        </div>

        {/* Right: Tools Panel */}
        <div className={`block`}>
          <Toolbar
            canvas={fabricCanvasRef.current}
            imageLoaded={imageLoaded}
            onCreateAnother={handleClearCanvas}
            activeTab={activeTab}
            onActiveTabChange={setActiveTab}
          />
        </div>
      </div>
    </div>
  )
}
