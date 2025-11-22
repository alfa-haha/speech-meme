'use client'

import { forwardRef, KeyboardEvent } from 'react'

interface SwitchProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  checked: boolean
  onCheckedChange?: (checked: boolean) => void
  label?: string
}

const Switch = forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { checked, onCheckedChange, label, className = '', disabled, ...rest },
  ref
) {
  // Compact sizes tuned to avoid overlapping adjacent text
  const trackWidth = 48
  const trackHeight = 28
  const padding = 3
  const knobSize = trackHeight - padding * 2
  const translateX = checked ? trackWidth - knobSize - padding * 2 : 0

  const handleKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onCheckedChange?.(!checked)
    }
  }

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onCheckedChange?.(!checked)}
      onKeyDown={handleKey}
      className={`relative shrink-0 inline-flex items-center rounded-full overflow-hidden transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      } ${className}`}
      style={{
        width: trackWidth,
        height: trackHeight,
        padding: padding,
        // Improve contrast: light gray when unchecked per request
        background: checked ? 'var(--primary-color)' : '#cecece',
      }}
      {...rest}
    >
      <span
        className="absolute bg-white rounded-full shadow-md transition-transform"
        style={{
          width: knobSize,
          height: knobSize,
          left: padding,
          top: padding,
          transform: `translateX(${translateX}px)`,
        }}
      />
    </button>
  )
})

export default Switch
