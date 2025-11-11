'use client'

import { useState, useEffect } from 'react'
import * as fabric from 'fabric'
import { MessageCircle, Type, Download, Copy, Trash2, RefreshCw, Sparkles } from 'lucide-react'
import { useToastActions } from '@/components/ui/Toast'
import BubblePanel from './BubblePanel'
import TextPanel from './TextPanel'
import {
  detectPlatformFeatures,
  PLATFORM_FALLBACK_SNAPSHOT,
  type PlatformDetectionSnapshot
} from '@/lib/compat/featureDetection'
import { exportPNG, downloadImage } from '@/lib/fabric/export'
import { copyPNG, getCopyLimitations } from '@/lib/fabric/clipboard'

interface ToolbarProps {
  canvas: fabric.Canvas | null
  imageLoaded: boolean
  onClearCanvas: () => void
}

type TabType = 'bubble' | 'text' | 'export'

export default function Toolbar({ canvas, imageLoaded, onClearCanvas }: ToolbarProps) {
  const [activeTab, setActiveTab] = useState<TabType>('bubble')

  const tabs = [
    { id: 'bubble' as TabType, label: 'Bubble Styles', icon: MessageCircle },
    { id: 'text' as TabType, label: 'Text Settings', icon: Type },
    { id: 'export' as TabType, label: 'Export Options', icon: Download },
  ]

  return (
    <div className="card-primary overflow-hidden h-full flex flex-col" style={{ padding: '1.5rem' }}>
      {/* Tab Headers */}
      <div className="border-b border-gray-700">
        <div className="flex flex-col">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`option-tab text-left border-b last:border-b-0 ${
                activeTab === tab.id ? 'active' : ''
              }`}
            >
              <tab.icon className="w-5 h-5 flex-shrink-0" />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'bubble' && (
          <BubblePanel canvas={canvas} disabled={!imageLoaded} />
        )}
        {activeTab === 'text' && (
          <TextPanel canvas={canvas} disabled={!imageLoaded} />
        )}
        {activeTab === 'export' && (
          <ExportPanel
            canvas={canvas}
            imageLoaded={imageLoaded}
            onClearCanvas={onClearCanvas}
          />
        )}
      </div>
    </div>
  )
}



function ExportPanel({ canvas, imageLoaded, onClearCanvas }: {
  canvas: fabric.Canvas | null
  imageLoaded: boolean
  onClearCanvas: () => void
}) {
  const [platform, setPlatform] = useState<PlatformDetectionSnapshot>(PLATFORM_FALLBACK_SNAPSHOT)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isCopying, setIsCopying] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const [selectedQuality, setSelectedQuality] = useState<'high' | 'medium' | 'low'>('high')
  const { success, error } = useToastActions()

  useEffect(() => {
    setPlatform(detectPlatformFeatures())
  }, [])

  const { isMobile, canClipboardPNG, isSafari, isWeChat } = platform
  const canCopy = canClipboardPNG && !isMobile

  // Handle generate/export
  const handleGenerate = async () => {
    if (!canvas || !imageLoaded || isGenerating) return

    setIsGenerating(true)
    try {
      const multipliers = {
        high: 2,
        medium: 1.5,
        low: 1
      }

      const result = await exportPNG(canvas, {
        format: 'png',
        multiplier: multipliers[selectedQuality],
        maxWidth: 2048,
        maxHeight: 2048,
        quality: 0.9
      })

      success(`Image generated successfully! (${(result.size / 1024).toFixed(1)}KB)`)
    } catch (err) {
      console.error('Failed to generate image:', err)
      error('Failed to generate image. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  // Handle copy to clipboard
  const handleCopy = async () => {
    if (!canvas || !imageLoaded || isCopying) return

    const limitations = getCopyLimitations()
    if (!limitations.supported) {
      error(limitations.reason || 'Copy not supported on this device')
      return
    }

    setIsCopying(true)
    try {
      const multipliers = {
        high: 1,
        medium: 0.75,
        low: 0.5
      }

      const result = await exportPNG(canvas, {
        format: 'png',
        multiplier: multipliers[selectedQuality],
        maxWidth: 1024,
        maxHeight: 1024,
        quality: 0.8
      })

      await copyPNG(result.dataUrl, {
        fallbackToDownload: false,
        showErrorMessage: true
      })

      success('Image copied to clipboard! You can paste it in Discord/Reddit.')
    } catch (err) {
      console.error('Failed to copy image:', err)
      let errorMessage = 'Failed to copy image. Please try again.'
      if (isSafari) {
        errorMessage = 'Safari doesn\'t support copying images. Use Download instead.'
      } else if (isWeChat) {
        errorMessage = 'WeChat browser doesn\'t support copying images. Use Download instead.'
      }
      error(errorMessage)
    } finally {
      setIsCopying(false)
    }
  }

  // Handle download
  const handleDownload = async () => {
    if (!canvas || !imageLoaded || isDownloading) return

    setIsDownloading(true)
    try {
      const multipliers = {
        high: 2,
        medium: 1.5,
        low: 1
      }

      const result = await exportPNG(canvas, {
        format: 'png',
        multiplier: multipliers[selectedQuality],
        maxWidth: 2048,
        maxHeight: 2048,
        quality: 0.9
      })

      downloadImage(result)
      success(`Image downloaded successfully! (${(result.size / 1024).toFixed(1)}KB)`)
    } catch (err) {
      console.error('Failed to download image:', err)
      error('Failed to download image. Please try again.')
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Export Format */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold gradient-text mb-2">Format</h4>
        <div className="space-y-3">
          {[
            { id: 'png', label: 'PNG (Recommended)', desc: 'Best quality, supports transparency' },
          ].map((format) => (
            <label
              key={format.id}
              className="card-interactive p-4 cursor-pointer relative"
            >
              <input
                type="radio"
                name="format"
                defaultChecked={format.id === 'png'}
                className="sr-only"
              />
              <div>
                <div className="font-medium text-sm text-primary">{format.label}</div>
                <div className="text-xs text-gray-text mt-1">{format.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Quality Settings */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold gradient-text mb-2">Quality</h4>
        <div className="space-y-3">
          {[
            { id: 'high', label: 'High (2x)', desc: 'Best for print and sharing' },
            { id: 'medium', label: 'Medium (1.5x)', desc: 'Good for web use' },
            { id: 'low', label: 'Low (1x)', desc: 'Smallest file size' }
          ].map((quality) => (
            <label
              key={quality.id}
              className={`card-interactive p-4 cursor-pointer relative ${
                selectedQuality === quality.id ? 'card-selected' : ''
              }`}
            >
              <input
                type="radio"
                name="quality"
                checked={selectedQuality === quality.id}
                onChange={() => setSelectedQuality(quality.id as 'high' | 'medium' | 'low')}
                className="sr-only"
              />
              <div>
                <div className={`font-medium text-sm ${
                  selectedQuality === quality.id ? 'text-primary' : 'text-gray-text'
                }`}>
                  {quality.label}
                </div>
                <div className="text-xs text-gray-text mt-1">{quality.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Export Actions */}
      <div className="space-y-4 pt-4 border-t border-gray-700">
        {/* Platform indicator for mobile users */}
        {isMobile && (
          <div className="mb-4 p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <div className="text-primary text-sm">
              📱 Mobile device detected - Download button recommended
            </div>
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={!imageLoaded || isGenerating}
          className={`
            btn-primary w-full justify-center
            ${!imageLoaded || isGenerating ? 'opacity-50 cursor-not-allowed' : ''}
          `}
          style={{ minHeight: '56px' }}
        >
          {isGenerating ? (
            <RefreshCw className="w-5 h-5 animate-spin" />
          ) : (
            <Sparkles className="w-5 h-5" />
          )}
          {isGenerating ? 'Generating...' : 'Generate'}
        </button>

        <div className="grid grid-cols-2 gap-2">
          {canCopy && (
            <button
              onClick={handleCopy}
              disabled={!imageLoaded || isCopying}
              className={`
                btn-secondary justify-center text-sm
                ${!imageLoaded || isCopying ? 'opacity-50 cursor-not-allowed' : ''}
              `}
              style={{ minHeight: '48px' }}
            >
              {isCopying ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              {isCopying ? 'Copying...' : 'Copy'}
            </button>
          )}
          <button
            onClick={handleDownload}
            disabled={!imageLoaded || isDownloading}
            className={`
              btn-secondary justify-center text-sm
              ${!imageLoaded || isDownloading ? 'opacity-50 cursor-not-allowed' : ''}
              ${!canCopy ? 'col-span-2' : ''}
            `}
            style={{ minHeight: '48px' }}
          >
            {isDownloading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            {isDownloading ? 'Downloading...' : 'Download'}
          </button>
        </div>

        <button
          onClick={onClearCanvas}
          className="w-full px-4 py-2 border border-gray-600 hover:border-gray-500 text-gray-text hover:text-gray-200 rounded-lg font-medium transition-all duration-200 text-sm bg-transparent hover:bg-gray-800/50"
        >
          <Trash2 className="w-4 h-4 inline mr-2" />
          Start New
        </button>
      </div>
    </div>
  )
}
