'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Download, Pencil, X } from 'lucide-react'
import { ToastProvider } from '@/components/ui/Toast'
import BubbleStudio from '@/components/studio/BubbleStudio'
import {
  bubbleAssetToPreset,
  type BubblePngAsset,
} from '@/lib/bubbles/catalog'

interface PngLibraryClientProps {
  assets: BubblePngAsset[]
  showAllCategoriesFilter?: boolean
}

const checkerboardStyle = {
  backgroundColor: '#1D1F27',
  backgroundImage:
    'linear-gradient(45deg, #262934 25%, transparent 25%), linear-gradient(-45deg, #262934 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #262934 75%), linear-gradient(-45deg, transparent 75%, #262934 75%)',
  backgroundSize: '18px 18px',
  backgroundPosition: '0 0, 0 9px, 9px -9px, -9px 0px',
}

export default function PngLibraryClient({
  assets,
  showAllCategoriesFilter = false,
}: PngLibraryClientProps) {
  const [styleFilter, setStyleFilter] = useState<string>('all')
  const [tailFilter, setTailFilter] = useState<string>('all')
  const [themeFilter, setThemeFilter] = useState<string>('all')
  const [editingAsset, setEditingAsset] = useState<BubblePngAsset | null>(null)

  const styleOptions = useMemo(
    () => Array.from(new Set(assets.map((a) => a.style))),
    [assets],
  )
  const tailOptions = useMemo(
    () => Array.from(new Set(assets.map((a) => a.tailDirection))),
    [assets],
  )
  const themeOptions = useMemo(
    () => Array.from(new Set(assets.map((a) => a.themeId))),
    [assets],
  )

  const filtered = useMemo(() => {
    return assets.filter((item) => {
      if (styleFilter !== 'all' && item.style !== styleFilter) return false
      if (tailFilter !== 'all' && item.tailDirection !== tailFilter) return false
      if (themeFilter !== 'all' && item.themeId !== themeFilter) return false
      return true
    })
  }, [assets, styleFilter, tailFilter, themeFilter])

  return (
    <ToastProvider>
      <div className="space-y-5">
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-[var(--border-subtle)] bg-[var(--bg-tray)] p-3 text-xs">
          {showAllCategoriesFilter && styleOptions.length > 1 ? (
            <label className="flex items-center gap-2 text-[var(--text-secondary)]">
              <span className="font-display font-bold uppercase tracking-wide text-[var(--text-muted)]">
                Style:
              </span>
              <select
                value={styleFilter}
                onChange={(e) => setStyleFilter(e.target.value)}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 font-semibold text-[var(--text-primary)]"
              >
                <option value="all">All Styles ({assets.length})</option>
                {styleOptions.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          <label className="flex items-center gap-2 text-[var(--text-secondary)]">
            <span className="font-display font-bold uppercase tracking-wide text-[var(--text-muted)]">
              Tail:
            </span>
            <select
              value={tailFilter}
              onChange={(e) => setTailFilter(e.target.value)}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 font-semibold text-[var(--text-primary)]"
            >
              <option value="all">All Directions</option>
              {tailOptions.map((t) => (
                <option key={t} value={t}>
                  {t.toUpperCase()}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-[var(--text-secondary)]">
            <span className="font-display font-bold uppercase tracking-wide text-[var(--text-muted)]">
              Color:
            </span>
            <select
              value={themeFilter}
              onChange={(e) => setThemeFilter(e.target.value)}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 py-1.5 font-semibold text-[var(--text-primary)]"
            >
              <option value="all">All Themes</option>
              {themeOptions.map((th) => (
                <option key={th} value={th}>
                  {th}
                </option>
              ))}
            </select>
          </label>

          <span className="ml-auto font-mono text-[var(--text-muted)]">
            Showing <strong className="text-[var(--text-primary)]">{filtered.length}</strong> transparent PNGs
          </span>
        </div>

        {/* Asset Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="zine-card flex flex-col gap-3 p-3.5"
            >
              <div
                className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-xl border-2 border-[var(--stage-ring)] p-4"
                style={checkerboardStyle}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.png512}
                  alt={item.alt}
                  width={512}
                  height={512}
                  loading="lazy"
                  className="h-full w-full object-contain drop-shadow"
                />
                <span className="absolute right-2 top-2 rounded-md border border-white/15 bg-[#121318]/85 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                  512px PNG
                </span>
              </div>

              <div className="space-y-1">
                {item.featuredSlug ? (
                  <h3 className="font-display text-sm font-extrabold text-[var(--text-primary)] leading-snug">
                    <Link
                      href={`/bubbles/${item.featuredSlug}/`}
                      className="hover:underline decoration-[var(--cta-lime)] decoration-2 underline-offset-4 transition-colors"
                    >
                      {item.title}
                    </Link>
                  </h3>
                ) : (
                  <h3 className="font-display text-sm font-extrabold text-[var(--text-primary)] leading-snug">
                    {item.title}
                  </h3>
                )}
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {(item.bytes512 / 1024).toFixed(1)} KB · Alpha transparent
                </p>
              </div>

              <div className="mt-auto grid grid-cols-2 gap-2 pt-1">
                <a
                  href={item.png512}
                  download={`${item.id}.png`}
                  className="btn-arcade-lime !shadow-[0_3px_0_#0B0C10] h-9 px-2 py-1.5 text-xs whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PNG
                </a>
                <button
                  type="button"
                  onClick={() => setEditingAsset(item)}
                  className="btn-arcade-secondary h-9 px-2 py-1.5 text-xs whitespace-nowrap"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit Text / Tail
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Inline Modal Studio for Editing Text / Flipping Tail */}
        {editingAsset ? (
          <div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-sm overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label={`Edit ${editingAsset.title}`}
          >
            <div className="relative w-full max-w-5xl rounded-3xl border-2 border-[#0B0C10] bg-[var(--bg-card)] p-4 sm:p-5 shadow-[6px_6px_0_#0B0C10]">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-base font-extrabold text-[var(--text-primary)]">
                    Customize Transparent PNG — {editingAsset.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Double-click the bubble to type text, drag the cyan dot to flip tail direction, then export PNG.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingAsset(null)}
                  aria-label="Close editor modal"
                  className="rounded-xl border-2 border-[var(--border-subtle)] bg-[var(--bg-tray)] p-2 text-[var(--text-primary)] hover:border-[var(--stage-ring)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <BubbleStudio
                key={editingAsset.id}
                preset={bubbleAssetToPreset(editingAsset)}
              />
            </div>
          </div>
        ) : null}
      </div>
    </ToastProvider>
  )
}
