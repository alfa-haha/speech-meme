'use client'

import { createContext, useContext, useState, useCallback, useMemo, ReactNode } from 'react'
import { CheckCircle, XCircle, X } from 'lucide-react'

export type ToastType = 'success' | 'error'

interface Toast {
  id: string
  type: ToastType
  message: string
  duration?: number
}

interface ToastContextType {
  toasts: Toast[]
  showToast: (message: string, type: ToastType, duration?: number) => void
  hideToast: (id: string) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}

interface ToastProviderProps {
  children: ReactNode
}

export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<Toast[]>([])

  const hideToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }, [])

  const showToast = useCallback((message: string, type: ToastType, duration = 3000) => {
    const id = Math.random().toString(36).substring(2, 9)
    const newToast: Toast = { id, type, message, duration }

    setToasts(prev => [...prev, newToast])

    // Auto-hide after duration
    if (duration > 0) {
      setTimeout(() => {
        hideToast(id)
      }, duration)
    }
  }, [hideToast])

  return (
    <ToastContext.Provider value={{ toasts, showToast, hideToast }}>
      {children}
      <ToastContainer />
    </ToastContext.Provider>
  )
}

function ToastContainer() {
  const { toasts, hideToast } = useToast()

  if (toasts.length === 0) return null

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <ToastItem
          key={toast.id}
          toast={toast}
          onClose={() => hideToast(toast.id)}
        />
      ))}
    </div>
  )
}

interface ToastItemProps {
  toast: Toast
  onClose: () => void
}

function ToastItem({ toast, onClose }: ToastItemProps) {
  const { type, message } = toast

  return (
    <div
      className={`
        flex items-center space-x-3 px-4 py-3 rounded-xl border-2 border-[#0B0C10] shadow-[4px_4px_0_#0B0C10]
        transform transition-all duration-200 ease-out
        animate-in slide-in-from-right-2 fade-in-0
        ${
          type === 'success'
            ? 'bg-[var(--accent-mint)] text-[#0B0C10]'
            : 'bg-[#FF3D8B] text-white'
        }
      `}
    >
      {/* Icon */}
      <div className="flex-shrink-0">
        {type === 'success' ? (
          <CheckCircle className="w-5 h-5" />
        ) : (
          <XCircle className="w-5 h-5" />
        )}
      </div>

      {/* Message */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold break-words">{message}</p>
      </div>

      {/* Close button */}
      <button
        onClick={onClose}
        className="flex-shrink-0 p-1 rounded-md hover:bg-black/10 transition-colors cursor-pointer"
        aria-label="Close toast"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}

// Convenience functions for common toast types
export const toast = {
  success: (message: string, duration?: number) => {
    void message; void duration;
    // This will be called from components that have access to the context
    throw new Error('toast.success must be called within a component that uses useToast()')
  },
  error: (message: string, duration?: number) => {
    void message; void duration;
    throw new Error('toast.error must be called within a component that uses useToast()')
  }
}

// Hook for convenience
export function useToastActions() {
  const { showToast } = useToast()
  const success = useCallback((message: string, duration?: number) => {
    showToast(message, 'success', duration)
  }, [showToast])
  const error = useCallback((message: string, duration?: number) => {
    showToast(message, 'error', duration)
  }, [showToast])

  return useMemo(() => ({ success, error }), [success, error])
}
