'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { usePathname } from 'next/navigation'

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const startEditingHref =
    pathname === '/'
      ? '#bubble-studio'
      : '/#bubble-studio'

  const navigation = [
    { name: 'Thought', href: '/thought-bubble-generator/' },
    { name: 'Manga', href: '/manga-speech-bubble-generator/' },
    { name: 'GIF Maker', href: '/speech-bubble-gif-maker/' },
    { name: 'Discord', href: '/discord-speech-bubble-maker/' },
    { name: 'Transparent PNG', href: '/transparent-speech-bubble-png/' },
    { name: 'Examples', href: '/examples/' },
  ]

  return (
    <nav
      className="fixed top-0 left-0 right-0 w-full z-50 glass-effect border-b border-gray-800 shadow-md md:shadow-lg"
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
            className="flex items-center space-x-2 hover:opacity-80 focus-ring rounded-md"
          >
            <Image
              src="/brand/logo.png"
              alt="SpeechMeme Logo"
              width={28}
              height={28}
              priority
            />
            <span className="text-xl font-semibold text-light-text">SpeechMeme</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-text hover:text-light-text transition-colors duration-200 text-sm font-medium py-2 focus-ring rounded-md"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center space-x-3">
            <Link
              href={startEditingHref}
              className="btn-primary !min-h-0 !min-w-0 h-9 px-4 py-1.5 text-sm whitespace-nowrap focus-ring"
            >
              Start Editing
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-text hover:text-light-text p-2 focus-ring rounded-md"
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

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden" id="mobile-primary-menu">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-dark-bg rounded-lg mt-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-text hover:text-light-text block px-3 py-3 text-base font-medium transition-colors duration-200 rounded-md focus-ring"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href={startEditingHref}
                className="btn-primary w-full btn-mobile-compact mt-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Start Editing
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
