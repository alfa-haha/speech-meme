"use client"

import Link from 'next/link'
import Image from 'next/image'
import { useMemo, useState } from 'react'
import { Share2, Twitter, Megaphone, Link as LinkIcon, MessageCircle } from 'lucide-react'
import PrivacyChoices from '@/components/privacy/PrivacyChoices'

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

  return (
    <footer className="mt-auto border-t pt-8 md:pt-12" style={{ background: 'rgba(255,255,255,0.02)', borderTopColor: 'rgba(255,255,255,0.08)' }}>
      <div className="container-site py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          {/* Left: Brand + tagline + copyright */}
          <div className="text-center md:text-left flex-1">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <Image src="/brand/logo.png" alt="SpeechMeme" width={24} height={24} />
              <span className="text-lg font-semibold">SpeechMeme</span>
            </div>
            <p className="mt-2 text-sm text-[rgba(255,255,255,0.85)]">The fastest way to create shareable memes</p>
            <p className="mt-4 text-sm text-[rgba(255,255,255,0.7)]">© {currentYear} SpeechMeme — Crafted for meme lovers</p>
          </div>

          {/* Right: Nav + Share */}
          <nav aria-label="Footer" className="flex-1">
            <div className="flex flex-col items-center md:items-end gap-4">
              <div className="flex items-center gap-5 text-[16px]">
                <Link href="mailto:hello@speechmeme.org" className="text-[rgba(255,255,255,0.85)] hover:text-[#8B7FFF] underline-offset-4 hover:underline transition-colors">Contact</Link>
                <span className="text-[rgba(255,255,255,0.3)] hidden md:inline">·</span>
                <Link href="/about" className="text-[rgba(255,255,255,0.85)] hover:text-[#8B7FFF] underline-offset-4 hover:underline transition-colors">About</Link>
                <span className="text-[rgba(255,255,255,0.3)] hidden md:inline">·</span>
                <Link href="/privacy" className="text-[rgba(255,255,255,0.85)] hover:text-[#8B7FFF] underline-offset-4 hover:underline transition-colors">Privacy</Link>
                <span className="text-[rgba(255,255,255,0.3)] hidden md:inline">·</span>
                <Link href="/terms" className="text-[rgba(255,255,255,0.85)] hover:text-[#8B7FFF] underline-offset-4 hover:underline transition-colors">Terms</Link>
                <span className="text-[rgba(255,255,255,0.3)] hidden md:inline">·</span>
                <PrivacyChoices />
              </div>

              {/* Share button with menu */}
              <div className="relative">
                <button
                  type="button"
                  onClick={share}
                  aria-haspopup="menu"
                  aria-expanded={open}
                  className="btn-secondary px-4 py-2 text-sm inline-flex items-center gap-2 focus-ring"
                >
                  <Share2 className="w-4 h-4" />
                  Share SpeechMeme
                </button>
                {open && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-56 card-primary p-2 text-left z-50"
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
          </nav>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 pt-6 pb-6 md:pb-8 border-t border-[rgba(255,255,255,0.08)] text-center">
          <p className="text-[12px] leading-6 text-[rgba(255,255,255,0.5)]">
            Users are responsible for uploaded content. See our <Link href="/terms" className="underline underline-offset-4 hover:text-[#8B7FFF] transition-colors">Terms of Service</Link>.
          </p>
        </div>
      </div>
    </footer>
  )
}
