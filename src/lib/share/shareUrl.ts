import { SITE_URL } from '@/lib/seo/pageMetadata'

export type ShareChannel = 'copy_link' | 'x' | 'reddit' | 'whatsapp' | 'telegram' | 'native'
export type ShareSurface = 'footer' | 'editor'

export function buildCanonicalShareUrl(pathname: string | null | undefined): string {
  const raw = (pathname ?? '/').trim()
  const withoutQueryOrHash = raw.split(/[?#]/, 1)[0] || '/'
  const withLeadingSlash = withoutQueryOrHash.startsWith('/')
    ? withoutQueryOrHash
    : `/${withoutQueryOrHash}`
  const normalizedPath = withLeadingSlash.endsWith('/')
    ? withLeadingSlash
    : `${withLeadingSlash}/`
  return `${SITE_URL}${normalizedPath}`
}

export function getSharePageTitle(fallback = 'SpeechMeme — Speech Bubble Meme Generator'): string {
  if (typeof document !== 'undefined') {
    const docTitle = document.title.trim()
    if (docTitle.length > 0) {
      return docTitle
    }
  }
  return fallback
}

export function buildSocialShareUrls(
  url: string,
  title: string,
): Record<'x' | 'reddit' | 'whatsapp' | 'telegram', string> {
  return {
    x: `https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    reddit: `https://www.reddit.com/submit?url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
    telegram: `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
  }
}

export function canUseNativeUrlShare(): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.share === 'function'
}

export async function triggerNativeUrlShare({
  url,
  title,
}: {
  url: string
  title: string
}): Promise<'shared' | 'aborted' | 'unsupported'> {
  if (!canUseNativeUrlShare()) {
    return 'unsupported'
  }

  try {
    await navigator.share({ title, url })
    return 'shared'
  } catch (err) {
    if (
      typeof err === 'object' &&
      err !== null &&
      'name' in err &&
      (err as { name?: string }).name === 'AbortError'
    ) {
      return 'aborted'
    }
    return 'unsupported'
  }
}
