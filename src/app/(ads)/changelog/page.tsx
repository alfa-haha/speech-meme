import type { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/seo/JsonLd'
import { createPageMetadata } from '@/lib/seo/pageMetadata'

export const metadata: Metadata = createPageMetadata({
  title: 'Changelog — Major SpeechMeme Releases & Updates',
  description:
    'Major releases and milestone updates for SpeechMeme, including dual-mode studio isolation, Dropzone-First workflow, Paper × Arcade UI, GIF support, and PNG library.',
  path: '/changelog/',
})

interface ChangelogEntry {
  version: string
  date: string
  tag: 'Major' | 'Update'
  title: string
  summary: string
  highlights: string[]
}

const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: 'v2.2',
    date: '2026-12-19',
    tag: 'Major',
    title: 'Dual-Mode Isolation, Dropzone-First Studio & Changelog',
    summary:
      'Separated fast Discord cutout workflows from editable text bubbles end-to-end and removed stock placeholder clutter from the initial canvas.',
    highlights: [
      'Hard-isolated Discord Cutout and Bubbles & Text modes across toolbar controls, live SVG rendering, and PNG/GIF export so hidden bubbles never leak into cutout outputs.',
      'Switched tool pages to a pure Dropzone-First upload stage (no pre-filled stock images or Quick Start overwrite strip), with a 1-click blank transparent canvas option for editable bubbles; /transparent-speech-bubble-png/ opens directly on alpha canvas.',
      'Upgraded Discord Cutout controls with visual Rounded/Boxy shape thumbnails, clear Placement/Tail/Size/Style switches, and a favorite-ready Discord GIF helper note.',
      'Replaced Templates in the top navigation with Discord Cutout, refocused /templates/ on blank transparent bubble overlays above remixable scenes, added Support SpeechMeme in the header, introduced this Changelog, and regenerated crisp square/SVG brand favicons.',
    ],
  },
  {
    version: 'v2.1',
    date: '2026-12-18',
    tag: 'Major',
    title: 'Paper × Arcade Dual-Theme Redesign & Brand Mascot',
    summary:
      'Rebuilt the global visual language around a bold dual-theme aesthetic and refreshed the SpeechMeme logo and icon system.',
    highlights: [
      'Launched Paper (light) and Arcade (dark) themes with instant switching and consistent studio tokens across all pages.',
      'Introduced the lime speech-bubble mascot logo and updated app manifest and brand assets.',
      'Retired the post-export donation popup modal in favor of quiet, non-intrusive Ko-fi support links.',
    ],
  },
  {
    version: 'v2.0',
    date: '2026-12-17',
    tag: 'Major',
    title: 'Parametric BubbleStudio Engine, Animated GIFs & 84+ PNG Hub',
    summary:
      'Replaced the legacy editor with a fast vector studio, added multi-frame animated GIF support, and expanded the site into a multi-tool hub.',
    highlights: [
      'Built BubbleStudio with inline text editing, 360° draggable tails, up to 4 independent bubbles, undo/redo history, and 8 vector styles (Classic, Thought, Shout, Manga, Whisper, Chat, Pixel, Caption).',
      'Added browser-side multi-frame GIF decoding, real-time playback preview, and optimized Discord GIF export (≤480px, ≤15fps).',
      'Launched 14 intent-focused tool landing pages, the 84+ transparent speech bubble PNG library (/speech-bubble-png/ with 12 featured detail pages), and remixable /templates/.',
    ],
  },
  {
    version: 'v1.2',
    date: '2026-08-01',
    tag: 'Update',
    title: 'Search Signal Consolidation & Original Example Assets',
    summary:
      'Cleaned up legacy routes and replaced third-party example imagery with traceable original assets.',
    highlights: [
      'Consolidated /editor/ → / and /examples/ → /templates/ with clean 301 redirects and deterministic sitemaps.',
      'Replaced earlier example images with original, traceable assets across templates and previews.',
    ],
  },
  {
    version: 'v1.1',
    date: '2026-07-21',
    tag: 'Update',
    title: 'Privacy Boundary & Usage Terms Update',
    summary:
      'Formalized dedicated ad-free privacy documentation and clearer terms for local browser processing.',
    highlights: [
      'Added a dedicated /privacy/ route boundary isolated from site-wide ad and tracking scripts.',
      'Updated /terms/ and homepage FAQ disclosures to accurately describe local image editing and content rights.',
    ],
  },
]

export default function ChangelogPage() {
  return (
    <div className="container-site py-12 sm:py-16">
      <JsonLd
        id="ld-breadcrumb-changelog"
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://speechmeme.org/',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Changelog',
              item: 'https://speechmeme.org/changelog/',
            },
          ],
        }}
      />

      <div className="max-w-3xl mx-auto space-y-10">
        <header className="space-y-4">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] inline-block pb-1 border-b-4 border-[var(--cta-lime)]">
            Changelog
          </h1>
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            A record of major SpeechMeme product releases and architectural milestones. Small bug fixes and routine maintenance are omitted to keep this log easy to scan.
          </p>
        </header>

        <ol className="space-y-6">
          {CHANGELOG_ENTRIES.map((entry) => (
            <li key={entry.version} className="zine-card p-6 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-md border border-[#0B0C10] bg-[var(--cta-lime)] px-2 py-0.5 font-mono text-xs font-bold text-[#0B0C10]">
                  {entry.version}
                </span>
                <span
                  className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wide ${
                    entry.tag === 'Major'
                      ? 'border-[#0B0C10] bg-[var(--accent-discord)] text-white'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-tray)] text-[var(--text-secondary)]'
                  }`}
                >
                  {entry.tag}
                </span>
                <time
                  dateTime={entry.date}
                  className="font-mono text-xs font-semibold text-[var(--text-muted)]"
                >
                  {entry.date}
                </time>
              </div>

              <div className="space-y-1.5">
                <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  {entry.title}
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {entry.summary}
                </p>
              </div>

              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {entry.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/" className="btn-arcade-lime h-11 px-6 text-sm">
            Open Studio
          </Link>
          <Link href="/discord-speech-bubble-maker/" className="btn-arcade-discord h-11 px-6 text-sm">
            Discord Cutout
          </Link>
          <Link href="/speech-bubble-png/" className="btn-arcade-secondary h-11 px-6 text-sm">
            Browse 84+ PNGs
          </Link>
        </div>
      </div>
    </div>
  )
}
