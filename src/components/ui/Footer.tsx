"use client"

import Link from 'next/link'
import Image from 'next/image'
import { useMemo, useState } from 'react'
import { Share2, Twitter, Megaphone, Link as LinkIcon, MessageCircle } from 'lucide-react'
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
    'text-sm text-[rgba(255,255,255,0.78)] hover:text-[#8B7FFF] underline-offset-4 hover:underline transition-colors'

  return (
    <footer
      className="mt-auto border-t pt-8 md:pt-12"
      style={{ background: 'rgba(255,255,255,0.02)', borderTopColor: 'rgba(255,255,255,0.08)' }}
    >
      <div className="container-site py-14 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand + Share */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image src="/brand/logo.png" alt="SpeechMeme" width={24} height={24} />
              <span className="text-lg font-semibold">SpeechMeme</span>
            </div>
            <p className="text-sm text-[rgba(255,255,255,0.8)] leading-relaxed">
              Editable speech, thought &amp; manga bubble studio + 84+ transparent PNGs in your browser.
            </p>
            <p className="text-xs text-[rgba(255,255,255,0.65)]">
              © {currentYear} SpeechMeme — Crafted for meme lovers
            </p>

            <div className="relative inline-block pt-1">
              <button
                type="button"
                onClick={share}
                aria-haspopup="menu"
                aria-expanded={open}
                className="btn-secondary !min-h-0 !min-w-0 px-4 py-2 text-sm inline-flex items-center gap-2 focus-ring"
              >
                <Share2 className="w-4 h-4" />
                Share SpeechMeme
              </button>
              {open && (
                <div
                  role="menu"
                  className="absolute left-0 mt-2 w-56 card-primary p-2 text-left z-50"
                  onMouseLeave={() => setOpen(false)}
                >
                  <a
                    href={shareUrls.x}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    role="menuitem"
                    className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/5 transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    <Twitter className="w-4 h-4" /> X (Twitter)
                  </a>
                  <a
                    href={shareUrls.reddit}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    role="menuitem"
                    className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/5 transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    <Megaphone className="w-4 h-4" /> Reddit
                  </a>
                  <a
                    href={shareUrls.discord}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    role="menuitem"
                    className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/5 transition-colors"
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
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-md hover:bg-white/5 transition-colors"
                    onClick={async () => {
                      await copyLink()
                      setOpen(false)
                    }}
                  >
                    <LinkIcon className="w-4 h-4" /> Copy Link
                  </button>
                  {copied && (
                    <div className="px-3 py-2 text-xs text-[rgba(255,255,255,0.7)]">Link copied</div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Column 2: Core Bubble Studios */}
          <nav aria-label="Core tools" className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-light-text">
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
            <h2 className="text-sm font-semibold uppercase tracking-wider text-light-text">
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
            <h2 className="text-sm font-semibold uppercase tracking-wider text-light-text">
              Company &amp; Legal
            </h2>
            <ul className="space-y-2.5">
              <li>
                <Link href="/about/" className={linkClass}>
                  About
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
              <li className="text-sm">
                <PrivacyChoices />
              </li>
            </ul>
          </nav>
        </div>

        {/* Disclaimer */}
        <div className="mt-10 pt-6 pb-4 border-t border-[rgba(255,255,255,0.08)] text-center">
          <p className="text-[12px] leading-6 text-[rgba(255,255,255,0.5)]">
            Users are responsible for uploaded content. See our{' '}
            <Link
              href="/terms/"
              className="underline underline-offset-4 hover:text-[#8B7FFF] transition-colors"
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
