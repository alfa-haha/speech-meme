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
          upload-zone text-center cursor-pointer flex flex-col items-center justify-center
          ${isDragActive || dragActive ? 'scale-[1.02]' : ''}
          ${error ? 'border-red-500 bg-red-500/10' : ''}
        `}
      >
        <input {...getInputProps()} />

        {/* Upload Icon with enhanced animation */}
        <div className={`upload-icon-container transition-all duration-300 ${
          isDragActive || dragActive ? 'scale-110' : 'scale-100'
        }`}>
          {isDragActive || dragActive ? (
            <Upload className="w-12 h-12 text-primary icon-glow" aria-hidden="true" />
          ) : (
            <ImageIcon className="w-12 h-12 text-primary" aria-hidden="true" />
          )}
        </div>

        {/* Upload Text */}
        <div className="text-center mb-6">
          <h3 className="upload-title">
            {isDragActive || dragActive
              ? 'Drop your image here'
              : 'Upload your image'
            }
          </h3>
          <p className="upload-subtitle">
            {isDragActive || dragActive
              ? 'Release to start creating'
              : 'Drag and drop or click to browse'
            }
          </p>
        </div>

        {/* Supported Formats */}
        <div className="flex flex-wrap justify-center mb-6">
          {['JPG', 'PNG', 'WEBP', 'SVG'].map((format) => (
            <span
              key={format}
              className="format-tag"
            >
              {format}
            </span>
          ))}
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg">
            <p className="text-red-400 text-sm font-medium">⚠️ {error}</p>
          </div>
        )}

        {/* Feature Highlights - moved up and enhanced */}
        <div className="flex gap-12 mt-8">
          <div className="upload-feature">
            <div className="upload-feature-icon bg-green-500/20">
              <Zap className="w-6 h-6" style={{ color: '#4ECDC4' }} />
            </div>
            <div className="upload-feature-title">Fast Processing</div>
            <div className="upload-feature-desc">Create memes in seconds</div>
          </div>
          <div className="upload-feature">
            <div className="upload-feature-icon bg-primary/20">
              <Lock className="w-6 h-6" style={{ color: '#6C63FF' }} />
            </div>
            <div className="upload-feature-title">100% Private</div>
            <div className="upload-feature-desc">Nothing leaves your device</div>
          </div>
          <div className="upload-feature">
            <div className="upload-feature-icon bg-yellow-500/20">
              <Upload className="w-6 h-6" style={{ color: '#FFD166' }} />
            </div>
            <div className="upload-feature-title">Local Only</div>
            <div className="upload-feature-desc">No server required</div>
          </div>
        </div>

        </div>
    </div>
  )
}
