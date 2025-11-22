'use client'

import { ReactNode, useCallback } from 'react'

type TabItem = {
  id: string
  label: ReactNode
  content: ReactNode
}

interface TabsProps {
  tabs: TabItem[]
  activeId: string
  onChange: (id: string) => void
  className?: string
}

export default function Tabs({ tabs, activeId, onChange, className = '' }: TabsProps) {
  const activeIndex = tabs.findIndex((t) => t.id === activeId)

  const onKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return
    e.preventDefault()
    let next = activeIndex
    if (e.key === 'ArrowLeft') next = Math.max(0, activeIndex - 1)
    if (e.key === 'ArrowRight') next = Math.min(tabs.length - 1, activeIndex + 1)
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = tabs.length - 1
    onChange(tabs[next].id)
  }, [activeIndex, onChange, tabs])

  return (
    <div className={className}>
      <div
        role="tablist"
        aria-orientation="horizontal"
        aria-label="Editor tabs"
        className="w-full mb-4 p-1 rounded-full border border-[var(--border-muted)] bg-[var(--bg-tertiary)] flex gap-1"
        onKeyDown={onKeyDown}
      >
        {tabs.map((t) => {
          const isActive = t.id === activeId
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${t.id}`}
              id={`tab-${t.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onChange(t.id)}
              className={`relative min-h-[44px] px-4 py-2 text-sm font-medium rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] transition-colors inline-flex items-center justify-center gap-2 flex-1 overflow-hidden` +
                (isActive
                  ? ' bg-[var(--primary-color)] text-white shadow-[var(--shadow-glow)]'
                  : ' text-gray-300 hover:text-white hover:bg-white/5')}
            >
              <span className="max-w-full overflow-hidden text-ellipsis whitespace-nowrap">{t.label}</span>
            </button>
          )
        })}
      </div>

      {tabs.map((t) => {
        const isActive = t.id === activeId
        return (
          <div
            key={t.id}
            role="tabpanel"
            id={`panel-${t.id}`}
            aria-labelledby={`tab-${t.id}`}
            className={`${isActive ? 'block' : 'hidden'}`}
          >
            {t.content}
          </div>
        )
      })}
    </div>
  )
}
