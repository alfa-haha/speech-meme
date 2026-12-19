'use client'

import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import BrandLogo from '@/components/ui/BrandLogo'
import ThemeToggle from '@/components/ui/ThemeToggle'

interface HeaderProps {
  lang?: 'en' | 'es'
}

export default function Header({ lang = 'en' }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const supportHref = 'https://ko-fi.com/alfahaha'
  const supportFullLabel = lang === 'es' ? 'Apoyar SpeechMeme' : 'Support SpeechMeme'

  const navigation = [
    { name: 'Discord Cutout', href: '/discord-speech-bubble-maker/' },
    { name: 'Thought', href: '/thought-bubble-generator/' },
    { name: 'Manga', href: '/manga-speech-bubble-generator/' },
    { name: 'GIF Maker', href: '/speech-bubble-gif-maker/' },
    { name: 'PNGs', badge: '80+', href: '/speech-bubble-png/' },
  ]

  const isActiveRoute = (href: string) => {
    const normalizedPath = pathname?.replace(/\/+$/, '') || ''
    const normalizedHref = href.replace(/\/+$/, '')
    return normalizedPath === normalizedHref
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 w-full z-50 bg-[var(--bg-header)] border-b-2 border-[var(--border-subtle)] backdrop-blur-md"
      aria-label="Primary"
      role="navigation"
    >
      <div className="container-site">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link
            href="/"
            title="Go to homepage"
            aria-label="Go to homepage"
            className="group flex items-center focus-ring rounded-md"
          >
            <BrandLogo size="sm" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-7">
            {navigation.map((item) => {
              const active = isActiveRoute(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap transition-colors py-2 focus-ring rounded-md ${
                    active
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{item.name}</span>
                  {item.badge ? (
                    <span className="px-1.5 py-0.5 rounded-md bg-[var(--accent-mint)] text-[#0B0C10] text-[10px] font-mono font-bold leading-none border border-[#0B0C10]">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              )
            })}
          </div>

          {/* Right Cluster: Always-visible ThemeToggle + Desktop CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />

            <a
              href={supportHref}
              target="_blank"
              rel="noopener noreferrer nofollow"
              aria-label={supportFullLabel}
              className="hidden lg:inline-flex btn-arcade-lime !h-9 !px-3.5 !text-xs whitespace-nowrap focus-ring"
            >
              <span>{supportFullLabel} 🍰</span>
            </a>

            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] p-2 focus-ring rounded-md"
                aria-label="Toggle mobile menu"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-primary-menu"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {isMobileMenuOpen ? (
                    <path d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden" id="mobile-primary-menu">
            <div className="px-3 pt-2.5 pb-3.5 space-y-1 bg-[var(--bg-card)] border-2 border-[var(--border-subtle)] rounded-2xl mt-2 mb-3 shadow-xl">
              {navigation.map((item) => {
                const active = isActiveRoute(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between px-3 py-2.5 text-base font-semibold transition-colors rounded-xl focus-ring ${
                      active
                        ? 'text-[var(--text-primary)] bg-[var(--bg-tray)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tray)]'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span>{item.name}</span>
                    {item.badge ? (
                      <span className="px-2 py-0.5 rounded-md bg-[var(--accent-mint)] text-[#0B0C10] text-xs font-mono font-bold leading-none border border-[#0B0C10]">
                        {item.badge}
                      </span>
                    ) : null}
                  </Link>
                )
              })}
              <a
                href={supportHref}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="btn-arcade-lime w-full !h-10 !text-sm mt-2 focus-ring"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {supportFullLabel} 🍰
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
