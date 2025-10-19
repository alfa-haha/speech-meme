'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, Image as ImageIcon, Lock, Zap } from 'lucide-react'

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
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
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
    <div className={`w-full ${className}`}>
      <div
        {...getRootProps()}
        className={`
          upload-zone p-8 text-center cursor-pointer min-h-[480px] md:min-h-[480px] flex flex-col justify-center
          ${isDragActive || dragActive ? 'scale-[1.02]' : ''}
          ${error ? 'border-red-500 bg-red-500/10' : ''}
        `}
      >
        <input {...getInputProps()} />

        {/* Upload Icon with animation */}
        <div className={`mb-6 transition-all duration-300 ${
          isDragActive || dragActive ? 'scale-110' : 'scale-100'
        }`}>
          <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center transition-all duration-300 ${
            isDragActive || dragActive
              ? 'bg-primary/20 text-primary animate-pulse'
              : 'bg-gray-700/50 text-gray-text'
          }`}>
            {isDragActive || dragActive ? (
              <Upload className="w-10 h-10 icon-glow" aria-hidden="true" />
            ) : (
              <ImageIcon className="w-10 h-10" aria-hidden="true" />
            )}
          </div>
        </div>

        {/* Upload Text */}
        <div className="space-y-3 mb-6">
          <h3 className="text-xl font-semibold gradient-text">
            {isDragActive || dragActive
              ? 'Drop your image here'
              : 'Upload your image'
            }
          </h3>
          <p className="text-gray-text">
            {isDragActive || dragActive
              ? 'Release to start creating'
              : 'Drag and drop or click to browse'
            }
          </p>
        </div>

        {/* Supported Formats */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {['JPG', 'PNG', 'WEBP'].map((format) => (
            <span
              key={format}
              className="px-3 py-1 bg-gray-700/50 text-gray-text text-xs rounded-full border border-gray-600"
            >
              {format}
            </span>
          ))}
          <span className="px-3 py-1 bg-gray-700/50 text-gray-text text-xs rounded-full border border-gray-600">
            Max 5MB
          </span>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
            <p className="text-red-400 text-sm font-medium">⚠️ {error}</p>
          </div>
        )}

        {/* Feature Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          <div className="flex flex-col items-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
              <Zap className="w-5 h-5" style={{ color: '#4ECDC4' }} />
            </div>
            <span className="text-xs text-gray-text">Fast Processing</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
              <Lock className="w-5 h-5" style={{ color: '#6C63FF' }} />
            </div>
            <span className="text-xs text-gray-text">100% Private</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
              <Upload className="w-5 h-5" style={{ color: '#FFD166' }} />
            </div>
            <span className="text-xs text-gray-text">Local Only</span>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-gray-text">
              <Zap className="w-4 h-4 text-gray-500" />
              <span>High-resolution images give the best results</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-text">
              <Lock className="w-4 h-4 text-gray-500" />
              <span>Your images never leave your device</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
