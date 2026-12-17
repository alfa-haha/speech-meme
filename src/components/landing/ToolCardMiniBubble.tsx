type Lang = 'en' | 'es'

type BubbleKind =
  | 'manga'
  | 'thought'
  | 'gif'
  | 'discord'
  | 'pixel'
  | 'comic'
  | 'chat'
  | 'png'
  | 'templates'
  | 'default'

function resolveKind(href: string): BubbleKind {
  const path = href.toLowerCase()
  if (path.includes('manga')) return 'manga'
  if (path.includes('thought')) return 'thought'
  if (path.includes('gif')) return 'gif'
  if (path.includes('discord') || path.includes('bottom-speech')) return 'discord'
  if (path.includes('pixel')) return 'pixel'
  if (path.includes('comic')) return 'comic'
  if (path.includes('chat')) return 'chat'
  if (path.includes('png')) return 'png'
  if (path.includes('templates')) return 'templates'
  return 'default'
}

function resolveBadgeMeta(href: string, lang: Lang): { label: string; toneClass: string } {
  const path = href.toLowerCase()
  if (path.includes('manga')) {
    return { label: 'MANGA', toneClass: 'bg-[#FF3D8B] text-white' }
  }
  if (path.includes('thought')) {
    return {
      label: lang === 'es' ? 'IDEA' : 'THOUGHT',
      toneClass: 'bg-[#00E5FF] text-[#0B0C10]',
    }
  }
  if (path.includes('gif')) {
    return {
      label: lang === 'es' ? 'GIF' : 'GIF MAKER',
      toneClass: 'bg-[#5865F2] text-white',
    }
  }
  if (path.includes('discord') || path.includes('bottom-speech')) {
    return { label: 'DISCORD', toneClass: 'bg-[#5865F2] text-white' }
  }
  if (path.includes('pixel')) {
    return { label: 'PIXEL', toneClass: 'bg-[#12B886] text-[#0B0C10]' }
  }
  if (path.includes('comic')) {
    return {
      label: lang === 'es' ? 'CÓMIC' : 'COMIC',
      toneClass: 'bg-[#FF3D8B] text-white',
    }
  }
  if (path.includes('chat')) {
    return { label: 'CHAT', toneClass: 'bg-[#3B82F6] text-white' }
  }
  if (path.includes('png')) {
    return { label: '84+ PNG', toneClass: 'bg-[#B8FF01] text-[#0B0C10]' }
  }
  if (path.includes('templates')) {
    return {
      label: lang === 'es' ? 'PLANTILLAS' : 'TEMPLATES',
      toneClass: 'bg-[#12B886] text-[#0B0C10]',
    }
  }
  if (path.includes('no-watermark')) {
    return {
      label: lang === 'es' ? 'LIMPIO' : 'CLEAN',
      toneClass: 'bg-[#B8FF01] text-[#0B0C10]',
    }
  }
  if (path.includes('text-bubble')) {
    return {
      label: lang === 'es' ? 'TEXTO' : 'TEXT',
      toneClass: 'bg-[#00E5FF] text-[#0B0C10]',
    }
  }
  if (path.includes('add-speech-bubble')) {
    return {
      label: lang === 'es' ? 'FOTO' : 'PHOTO',
      toneClass: 'bg-[#B8FF01] text-[#0B0C10]',
    }
  }
  return { label: 'STUDIO', toneClass: 'bg-[#B8FF01] text-[#0B0C10]' }
}

export function ToolCardCategoryBadge({
  href,
  lang = 'en',
}: {
  href: string
  lang?: Lang
}) {
  const { label, toneClass } = resolveBadgeMeta(href, lang)
  return (
    <span
      className={`inline-flex items-center rounded-md border-2 border-[#0B0C10] px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider shadow-[2px_2px_0_#0B0C10] ${toneClass}`}
    >
      {label}
    </span>
  )
}

export default function ToolCardMiniBubble({
  href,
  lang = 'en',
}: {
  href: string
  lang?: Lang
}) {
  const kind = resolveKind(href)

  return (
    <svg
      viewBox="0 0 84 48"
      width="68"
      height="39"
      fill="none"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-200 group-hover:rotate-[4deg] group-hover:scale-[1.06]"
    >
      {kind === 'manga' && (
        <>
          <path
            d="M 8 6 H 74 V 33 H 40 L 26 43 L 28 33 H 8 Z"
            transform="translate(2.5 2.5)"
            fill="#0B0C10"
          />
          <path
            d="M 8 6 H 74 V 33 H 40 L 26 43 L 28 33 H 8 Z"
            fill="#FFFFFF"
            stroke="#0B0C10"
            strokeWidth="2.4"
            strokeLinejoin="miter"
          />
          <text
            x="41"
            y="19.5"
            fill="#0B0C10"
            fontSize="11.5"
            fontFamily="var(--font-display), system-ui, sans-serif"
            fontWeight="800"
            textAnchor="middle"
            dominantBaseline="central"
          >
            {lang === 'es' ? '¡¿QUÉ?!' : 'NANI?!'}
          </text>
        </>
      )}

      {kind === 'thought' && (
        <>
          <path
            d="M 18 28 C 10 28 7 21 12 16 C 11 9 19 5 28 8 C 34 3 47 4 52 9 C 60 6 70 11 69 18 C 75 21 73 30 65 30 C 60 33 49 33 42 30 C 34 33 23 32 18 28 Z"
            transform="translate(2 2)"
            fill="#0B0C10"
          />
          <path
            d="M 18 28 C 10 28 7 21 12 16 C 11 9 19 5 28 8 C 34 3 47 4 52 9 C 60 6 70 11 69 18 C 75 21 73 30 65 30 C 60 33 49 33 42 30 C 34 33 23 32 18 28 Z"
            fill="#FFFFFF"
            stroke="#0B0C10"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="38" r="3.4" fill="#FFFFFF" stroke="#0B0C10" strokeWidth="2" />
          <circle cx="15" cy="43.5" r="2.1" fill="#FFFFFF" stroke="#0B0C10" strokeWidth="1.8" />
          <text
            x="41"
            y="18.5"
            fill="#0B0C10"
            fontSize="10.5"
            fontFamily="var(--font-display), system-ui, sans-serif"
            fontWeight="800"
            textAnchor="middle"
            dominantBaseline="central"
          >
            3 AM...
          </text>
        </>
      )}

      {kind === 'gif' && (
        <>
          <path
            d="M 14 6 H 68 Q 76 6 76 14 V 25 Q 76 33 68 33 H 36 L 24 43 L 26 33 H 14 Q 6 33 6 25 V 14 Q 6 6 14 6 Z"
            transform="translate(2.5 2.5)"
            fill="#0B0C10"
          />
          <path
            d="M 14 6 H 68 Q 76 6 76 14 V 25 Q 76 33 68 33 H 36 L 24 43 L 26 33 H 14 Q 6 33 6 25 V 14 Q 6 6 14 6 Z"
            fill="#FFFFFF"
            stroke="#0B0C10"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <rect x="13" y="12" width="11" height="14" rx="3" fill="#5865F2" stroke="#0B0C10" strokeWidth="1.6" />
          <polygon points="17,15.5 21.5,19 17,22.5" fill="#FFFFFF" />
          <text
            x="49"
            y="19.5"
            fill="#0B0C10"
            fontSize="12"
            fontFamily="var(--font-display), system-ui, sans-serif"
            fontWeight="800"
            textAnchor="middle"
            dominantBaseline="central"
          >
            GIF!
          </text>
        </>
      )}

      {kind === 'discord' && (
        <>
          <path
            d="M 12 6 H 70 Q 76 6 76 12 V 27 Q 76 33 70 33 H 44 L 36 42 L 32 33 H 12 Q 6 33 6 27 V 12 Q 6 6 12 6 Z"
            transform="translate(2.5 2.5)"
            fill="#0B0C10"
          />
          <path
            d="M 12 6 H 70 Q 76 6 76 12 V 27 Q 76 33 70 33 H 44 L 36 42 L 32 33 H 12 Q 6 33 6 27 V 12 Q 6 6 12 6 Z"
            fill="#FFFFFF"
            stroke="#0B0C10"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <text
            x="41"
            y="19.5"
            fill="#5865F2"
            fontSize="12.5"
            fontFamily="var(--font-display), system-ui, sans-serif"
            fontWeight="800"
            textAnchor="middle"
            dominantBaseline="central"
          >
            CUT!
          </text>
        </>
      )}

      {kind === 'pixel' && (
        <>
          <path
            d="M 12 6 H 70 V 10 H 75 V 29 H 70 V 33 H 35 V 42 H 27 V 33 H 12 V 29 H 7 V 10 H 12 Z"
            transform="translate(2.5 2.5)"
            fill="#0B0C10"
          />
          <path
            d="M 12 6 H 70 V 10 H 75 V 29 H 70 V 33 H 35 V 42 H 27 V 33 H 12 V 29 H 7 V 10 H 12 Z"
            fill="#FFFFFF"
            stroke="#0B0C10"
            strokeWidth="2.4"
            strokeLinejoin="miter"
          />
          <text
            x="41"
            y="19.5"
            fill="#0B0C10"
            fontSize="11"
            fontFamily="var(--font-mono), ui-monospace, monospace"
            fontWeight="700"
            textAnchor="middle"
            dominantBaseline="central"
          >
            GG EZ
          </text>
        </>
      )}

      {kind === 'comic' && (
        <>
          <polygon
            points="41,3 49,10 62,5 60,14 75,16 65,24 74,33 58,32 54,42 42,35 30,43 28,33 11,35 19,25 7,17 21,14 18,5 32,10"
            transform="translate(2.5 2)"
            fill="#0B0C10"
          />
          <polygon
            points="41,3 49,10 62,5 60,14 75,16 65,24 74,33 58,32 54,42 42,35 30,43 28,33 11,35 19,25 7,17 21,14 18,5 32,10"
            fill="#FFFFFF"
            stroke="#0B0C10"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <text
            x="41"
            y="22"
            fill="#FF3D8B"
            fontSize="11.5"
            fontFamily="var(--font-display), system-ui, sans-serif"
            fontWeight="800"
            textAnchor="middle"
            dominantBaseline="central"
          >
            BAM!
          </text>
        </>
      )}

      {kind === 'chat' && (
        <>
          <path
            d="M 15 6 H 67 Q 76 6 76 15 V 24 Q 76 33 67 33 H 36 L 23 42 L 25 33 H 15 Q 6 33 6 24 V 15 Q 6 6 15 6 Z"
            transform="translate(2.5 2.5)"
            fill="#0B0C10"
          />
          <path
            d="M 15 6 H 67 Q 76 6 76 15 V 24 Q 76 33 67 33 H 36 L 23 42 L 25 33 H 15 Q 6 33 6 24 V 15 Q 6 6 15 6 Z"
            fill="#3B82F6"
            stroke="#0B0C10"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <text
            x="41"
            y="19.5"
            fill="#FFFFFF"
            fontSize="11.5"
            fontFamily="var(--font-display), system-ui, sans-serif"
            fontWeight="800"
            textAnchor="middle"
            dominantBaseline="central"
          >
            HEY!
          </text>
        </>
      )}

      {kind === 'png' && (
        <>
          <path
            d="M 14 6 H 68 Q 76 6 76 14 V 25 Q 76 33 68 33 H 36 L 24 42 L 26 33 H 14 Q 6 33 6 25 V 14 Q 6 6 14 6 Z"
            transform="translate(2.5 2.5)"
            fill="#0B0C10"
          />
          <path
            d="M 14 6 H 68 Q 76 6 76 14 V 25 Q 76 33 68 33 H 36 L 24 42 L 26 33 H 14 Q 6 33 6 25 V 14 Q 6 6 14 6 Z"
            fill="#FFFFFF"
            stroke="#0B0C10"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <text
            x="41"
            y="19.5"
            fill="#0B0C10"
            fontSize="10.5"
            fontFamily="var(--font-mono), ui-monospace, monospace"
            fontWeight="700"
            textAnchor="middle"
            dominantBaseline="central"
          >
            84+ PNG
          </text>
        </>
      )}

      {kind === 'templates' && (
        <>
          <rect
            x="16"
            y="4"
            width="60"
            height="24"
            rx="8"
            fill="#B8FF01"
            stroke="#0B0C10"
            strokeWidth="2.2"
          />
          <path
            d="M 12 11 H 64 Q 70 11 70 17 V 28 Q 70 34 64 34 H 34 L 22 43 L 24 34 H 12 Q 6 34 6 28 V 17 Q 6 11 12 11 Z"
            fill="#FFFFFF"
            stroke="#0B0C10"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <text
            x="38"
            y="22.5"
            fill="#0B0C10"
            fontSize="10.5"
            fontFamily="var(--font-display), system-ui, sans-serif"
            fontWeight="800"
            textAnchor="middle"
            dominantBaseline="central"
          >
            REMIX!
          </text>
        </>
      )}

      {kind === 'default' && (
        <>
          <path
            d="M 14 6 H 68 Q 76 6 76 14 V 25 Q 76 33 68 33 H 36 L 24 42 L 26 33 H 14 Q 6 33 6 25 V 14 Q 6 6 14 6 Z"
            transform="translate(2.5 2.5)"
            fill="#0B0C10"
          />
          <path
            d="M 14 6 H 68 Q 76 6 76 14 V 25 Q 76 33 68 33 H 36 L 24 42 L 26 33 H 14 Q 6 33 6 25 V 14 Q 6 6 14 6 Z"
            fill="#FFFFFF"
            stroke="#0B0C10"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <text
            x="41"
            y="19.5"
            fill="#0B0C10"
            fontSize="12"
            fontFamily="var(--font-display), system-ui, sans-serif"
            fontWeight="800"
            textAnchor="middle"
            dominantBaseline="central"
          >
            LOL!
          </text>
        </>
      )}
    </svg>
  )
}
