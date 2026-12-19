"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Share2 } from 'lucide-react'
import BrandLogo from '@/components/ui/BrandLogo'
import ShareModal from '@/components/ui/ShareModal'
import PrivacyChoices from '@/components/privacy/PrivacyChoices'
import {
  detectPlatformFeatures,
  PLATFORM_FALLBACK_SNAPSHOT,
  type PlatformDetectionSnapshot,
} from '@/lib/compat/featureDetection'
import { trackEditorEvent } from '@/lib/metrics/events'
import {
  buildCanonicalShareUrl,
  canUseNativeUrlShare,
  getSharePageTitle,
  triggerNativeUrlShare,
} from '@/lib/share/shareUrl'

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
  const pathname = usePathname()
  const [platform, setPlatform] = useState<PlatformDetectionSnapshot>(PLATFORM_FALLBACK_SNAPSHOT)
  const [shareOpen, setShareOpen] = useState(false)
  const [shareTitle, setShareTitle] = useState('SpeechMeme — Speech Bubble Meme Generator')

  useEffect(() => {
    setPlatform(detectPlatformFeatures())
  }, [])

  const shareUrl = buildCanonicalShareUrl(pathname)

  const handleShareClick = async () => {
    const title = getSharePageTitle()
    setShareTitle(title)

    if (platform.isMobile && canUseNativeUrlShare()) {
      trackEditorEvent('share_open', { surface: 'footer', method: 'native' })
      const outcome = await triggerNativeUrlShare({ url: shareUrl, title })
      if (outcome === 'shared') {
        trackEditorEvent('share_action', { channel: 'native', surface: 'footer' })
        return
      }
      if (outcome === 'aborted') {
        return
      }
    }

    trackEditorEvent('share_open', { surface: 'footer', method: 'modal' })
    setShareOpen(true)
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

            <div className="pt-1">
              <button
                type="button"
                onClick={handleShareClick}
                aria-haspopup="dialog"
                aria-expanded={shareOpen}
                className="btn-arcade-secondary h-9 px-3.5 text-xs focus-ring"
              >
                <Share2 className="w-4 h-4" />
                Share SpeechMeme
              </button>
              <ShareModal
                isOpen={shareOpen}
                onClose={() => setShareOpen(false)}
                url={shareUrl}
                title={shareTitle}
                surface="footer"
              />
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
