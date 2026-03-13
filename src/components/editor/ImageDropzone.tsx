'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { MessageCircle } from 'lucide-react'

interface ImageDropzoneProps {
  onImageUpload: (file: File) => void
  className?: string
  loading?: boolean
}

export default function ImageDropzone({ onImageUpload, className = '', loading = false }: ImageDropzoneProps) {
  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Validate file
  const validateFile = useCallback((file: File): string | null => {
    // Check file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
    if (!allowedTypes.includes(file.type)) {
      return 'Invalid file type. Please upload JPG, JPEG, PNG, GIF or WEBP images.'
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
    console.log('🎯 ImageDropzone: Files received:', files.length)
    setError(null)

    if (files.length === 0) {
      console.log('⚠️ ImageDropzone: No files provided')
      return
    }

    const file = files[0]
    console.log('📁 ImageDropzone: Processing file:', file.name, file.type, file.size)

    const validationError = validateFile(file)

    if (validationError) {
      console.log('❌ ImageDropzone: Validation error:', validationError)
      setError(validationError)
      return
    }

    console.log('✅ ImageDropzone: File validation passed, calling onImageUpload')
    onImageUpload(file)
  }, [validateFile, onImageUpload])

  // Setup dropzone
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: handleFile,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp', '.gif']
    },
    maxFiles: 1,
    multiple: false,
    noClick: false, // Allow click to upload
    onDragEnter: () => {
      console.log('🎯 ImageDropzone: Drag enter')
      setDragActive(true)
    },
    onDragLeave: () => {
      console.log('🎯 ImageDropzone: Drag leave')
      setDragActive(false)
    },
    onDropAccepted: () => {
      console.log('✅ ImageDropzone: File accepted')
      setDragActive(false)
    },
    onDropRejected: () => {
      console.log('❌ ImageDropzone: File rejected')
      setDragActive(false)
      setError('Invalid file. Please upload a valid image file.')
    }
  })

  return (
    <div className={`w-full h-full ${className}`}>
      <div
        {...getRootProps()}
        className={`
          upload-zone text-center cursor-pointer flex flex-col items-center justify-center
          ${isDragActive || dragActive ? 'scale-[1.02]' : ''}
          ${error ? 'border-red-500 bg-red-500/10' : ''}
          ${loading ? 'opacity-80' : ''}
        `}
      >
        <input {...getInputProps()} />

        {/* Simple uploader UI (per design) */}
        <div className="flex flex-col items-center">
          <div className={`mb-4 w-16 h-16 rounded-full flex items-center justify-center ${
            isDragActive || dragActive ? 'bg-primary/30' : 'bg-primary/20'
          }`}>
            <MessageCircle className={`w-7 h-7 ${isDragActive || dragActive ? 'text-[var(--primary-color)]' : 'text-[var(--primary-color)]'}`} />
          </div>
          <div className="text-center">
            <div className="text-base font-semibold text-gray-900">{loading ? 'Processing image…' : 'Upload your image'}</div>
            <div className="text-sm text-gray-600 mt-1">{loading ? 'Please wait a moment' : 'Click to browse or drag and drop'}</div>
            <div className="text-xs text-gray-500 mt-2">.jpg, .jpeg, .png, .gif, .webp • Max 5 MB</div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-6 p-3 bg-red-500/20 border border-red-500/30 rounded-lg">
            <p className="text-red-400 text-sm font-medium">⚠️ {error}</p>
          </div>
        )}

      </div>
    </div>
  )
}
