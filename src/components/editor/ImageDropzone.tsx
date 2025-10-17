'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'

interface ImageDropzoneProps {
  onImageUpload: (file: File) => void
  className?: string
}

export default function ImageDropzone({ onImageUpload, className = '' }: ImageDropzoneProps) {
  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Validate file
  const validateFile = useCallback((file: File): string | null => {
    // Check file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      return 'Invalid file type. Please upload JPG, PNG, or WEBP images only.'
    }

    // Check file size (5MB limit)
    const maxSize = 5 * 1024 * 1024 // 5MB in bytes
    if (file.size > maxSize) {
      return 'File size too large. Please upload images smaller than 5MB.'
    }

    return null
  }, [])

  // Handle file selection
  const handleFile = useCallback((files: File[]) => {
    setError(null)

    if (files.length === 0) return

    const file = files[0]
    const validationError = validateFile(file)

    if (validationError) {
      setError(validationError)
      return
    }

    onImageUpload(file)
  }, [validateFile, onImageUpload])

  // Setup dropzone
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleFile,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxFiles: 1,
    multiple: false,
    noClick: false, // Allow click to upload
    onDragEnter: () => setDragActive(true),
    onDragLeave: () => setDragActive(false),
    onDropAccepted: () => setDragActive(false),
    onDropRejected: () => {
      setDragActive(false)
      setError('Invalid file. Please upload a valid image file.')
    }
  })

  return (
    <div className={`w-full ${className}`}>
      <div
        {...getRootProps()}
        className={`
          relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-200
          ${isDragActive || dragActive
            ? 'border-primary bg-primary/10 scale-[1.02]'
            : 'border-gray-600 hover:border-gray-500 bg-gray-800/30'
          }
          ${error ? 'border-red-500 bg-red-500/10' : ''}
        `}
      >
        <input {...getInputProps()} />

        {/* Upload Icon */}
        <div className="text-6xl mb-4">
          {isDragActive || dragActive ? '📥' : '📤'}
        </div>

        {/* Upload Text */}
        <div className="space-y-2">
          <p className="text-light-text font-medium">
            {isDragActive || dragActive
              ? 'Drop your image here'
              : 'Drag or click to upload image'
            }
          </p>
          <p className="text-gray-text text-sm">
            Supports JPG, PNG, WEBP formats (max 5MB)
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-4 p-3 bg-red-500/20 border border-red-500 rounded-lg">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Additional Info */}
        <div className="mt-6 text-xs text-gray-text">
          <p>• High-quality images work best</p>
          <p>• Your images are processed locally and never uploaded</p>
        </div>
      </div>
    </div>
  )
}