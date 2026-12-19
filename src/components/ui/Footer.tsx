"use client"

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Share2, Twitter, Megaphone, Link as LinkIcon, MessageCircle } from 'lucide-react'
import BrandLogo from '@/components/ui/BrandLogo'
import PrivacyChoices from '@/components/privacy/PrivacyChoices'

const coreToolLinks = [
  { href: '/', label: 'Speech Bubble Generator' },
  { href: '/discord-speech-bubble-maker/', label: 'Discord Speech Bubble Maker' },
  { href: '/thought-bubble-generator/', label: 'Thought Bubble Generator' },
  { href: '/manga-speech-bubble-generator/', label: 'Manga Speech Bubble Generator' },
  { href: '/text-bubble-generator/', label: 'Text Bubble Generator' },
  { href: '/speech-bubble-gif-maker/', label: 'Speech Bubble GIF Maker' },
  { href: '/comic-speech-bubble-maker/', label: 'Comic Speech Bubble Maker' },
  { href: '/chat-bubble-generator/', label: 'Chat Bubble Generator' },
]

const resourceLinks = [
  { href: '/pixel-speech-bubble-generator/', label: 'Pixel Speech Bubble Generator' },
  { href: '/bottom-speech-bubble-maker/', label: 'Bottom Speech Bubble Maker' },
  { href: '/add-speech-bubble-to-image/', label: 'Add Speech Bubble to Photo' },
  { href: '/transparent-speech-bubble-png/', label: 'Transparent PNG Studio' },
  { href: '/no-watermark-speech-bubble/', label: 'No Watermark Meme Maker' },
  { href: '/speech-bubble-generator/', label: 'Bubble Generator Overview' },
  { href: '/speech-bubble-png/', label: 'Speech Bubble PNGs (84+)' },
  { href: '/thought-bubble-png/', label: 'Thought Bubble PNGs' },
  { href: '/text-bubble-png/', label: 'Text Bubble PNGs' },
  { href: '/manga-speech-bubble-png/', label: 'Manga Speech Bubble PNGs' },
  { href: '/templates/', label: 'Meme Templates' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const share = () => {
    const url = typeof window !== 'undefined' ? window.location.origin : 'https://speechmeme.org'
    const text = 'Create Speech Memes in seconds — '
    if (typeof navigator !== 'undefined') {
      const nav = navigator as Navigator & {
        share?: (data: { title?: string; text?: string; url?: string }) => Promise<void>
      }
      if (nav.share) {
        nav
          .share({ title: 'SpeechMeme', text, url })
          .catch(() => {})
        return
      }
    }
    setOpen((v) => !v)
  }

  const shareUrls = useMemo(() => {
    const url = typeof window !== 'undefined' ? window.location.origin : 'https://speechmeme.org'
    const title = 'Create Speech Memes in seconds'
    return {
      x: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
      reddit: `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
      link: url,
      discord: 'https://discord.com/app',
    }
  }, [])

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrls.link)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {}
  }

  const linkClass =
    'text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline-offset-4 hover:underline decoration-[var(--cta-lime)] decoration-2 transition-colors'

  return (
    <footer className="mt-auto border-t-2 border-[var(--border-subtle)] bg-[var(--bg-tray)] pt-8 md:pt-12">
      <div className="container-site py-14 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand + Share */}
          <div className="space-y-4">
            <Link
              href="/"
              className="group inline-flex items-center focus-ring rounded-md"
              aria-label="Go to SpeechMeme homepage"
            >
              <BrandLogo size="sm" />
            </Link>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Editable speech, thought &amp; manga bubble studio + 84+ transparent PNGs in your browser.
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              © {currentYear} SpeechMeme — Crafted for meme lovers
            </p>

            <div className="relative inline-block pt-1">
              <button
                type="button"
                onClick={share}
                aria-haspopup="menu"
                aria-expanded={open}
                className="btn-arcade-secondary h-9 px-3.5 text-xs focus-ring"
              >
                <Share2 className="w-4 h-4" />
                Share SpeechMeme
              </button>
              {open && (
                <div
                  role="menu"
                  className="absolute left-0 mt-2 w-56 rounded-2xl border-2 border-[#0B0C10] bg-[var(--bg-card)] p-2 text-left text-sm text-[var(--text-primary)] shadow-[4px_4px_0_#0B0C10] z-50"
                  onMouseLeave={() => setOpen(false)}
                >
                  <a
                    href={shareUrls.x}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    role="menuitem"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[var(--bg-tray)] transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    <Twitter className="w-4 h-4" /> X (Twitter)
                  </a>
                  <a
                    href={shareUrls.reddit}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    role="menuitem"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[var(--bg-tray)] transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    <Megaphone className="w-4 h-4" /> Reddit
                  </a>
                  <a
                    href={shareUrls.discord}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    role="menuitem"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[var(--bg-tray)] transition-colors"
                    onClick={async () => {
                      await copyLink()
                      setOpen(false)
                    }}
                  >
                    <MessageCircle className="w-4 h-4" /> Discord
                  </a>
                  <button
                    type="button"
                    role="menuitem"
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[var(--bg-tray)] transition-colors cursor-pointer"
                    onClick={async () => {
                      await copyLink()
                      setOpen(false)
                    }}
                  >
                    <LinkIcon className="w-4 h-4" /> Copy Link
                  </button>
                  {copied && (
                    <div className="px-3 py-2 text-xs font-mono font-bold text-[var(--accent-mint)]">
                      Link copied
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Column 2: Core Bubble Studios */}
          <nav aria-label="Core tools" className="space-y-3">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
              Bubble Studios
            </h2>
            <ul className="space-y-2">
              {coreToolLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: More Tools, PNGs & Templates */}
          <nav aria-label="PNGs and Templates" className="space-y-3">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
              PNGs &amp; Templates
            </h2>
            <ul className="space-y-2">
              {resourceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Company & Legal */}
          <nav aria-label="Footer" className="space-y-3">
            <h2 className="font-display text-sm font-extrabold uppercase tracking-wider text-[var(--text-primary)]">
              Company &amp; Legal
            </h2>
            <ul className="space-y-2.5">
              <li>
                <Link href="/about/" className={linkClass}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/changelog/" className={linkClass}>
                  Changelog
                </Link>
              </li>
              <li>
                <Link href="/privacy/" className={linkClass}>
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms/" className={linkClass}>
                  Terms
                </Link>
              </li>
              <li>
                <Link href="mailto:hello@speechmeme.org" className={linkClass}>
                  Contact
                </Link>
              </li>
              <li>
                <a
                  href="https://ko-fi.com/alfahaha"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className={linkClass}
                >
                  Support SpeechMeme 🍰
                </a>
              </li>
              <li className="text-sm">
                <PrivacyChoices />
              </li>
            </ul>
          </nav>
        </div>

        {/* Disclaimer */}
        <div className="mt-10 pt-6 pb-4 border-t border-[var(--border-subtle)] text-center">
          <p className="text-[12px] leading-6 text-[var(--text-muted)]">
            Users are responsible for uploaded content. See our{' '}
            <Link
              href="/terms/"
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline underline-offset-4 decoration-[var(--cta-lime)] decoration-2 transition-colors"
            >
              Terms of Service
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  )
}
