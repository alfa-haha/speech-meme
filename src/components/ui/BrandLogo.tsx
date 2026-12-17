interface BrandLogoProps {
  size?: 'sm' | 'md'
  showWordmark?: boolean
  className?: string
}

const BUBBLE_PATH =
  'M 15 4 L 31 4 Q 42 4 42 15 L 42 21 Q 42 32 31 32 L 21 32 Q 16 36.5 9.5 39.2 Q 11.8 35.2 12.2 31.2 Q 4 29.8 4 21 L 4 15 Q 4 4 15 4 Z'

export default function BrandLogo({
  size = 'sm',
  showWordmark = true,
  className = '',
}: BrandLogoProps) {
  const iconWidth = size === 'sm' ? 34 : 40
  const iconHeight = size === 'sm' ? 31 : 37
  const speechTextSize = size === 'sm' ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
  const memeTextSize = size === 'sm' ? 'text-sm sm:text-base' : 'text-base sm:text-lg'

  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <svg
        viewBox="0 0 48 44"
        width={iconWidth}
        height={iconHeight}
        fill="none"
        aria-hidden="true"
        className="shrink-0 -rotate-4 transition-transform duration-150 group-hover:-rotate-6 group-hover:scale-105"
      >
        <path d={BUBBLE_PATH} transform="translate(2.5 2.5)" fill="#0B0C10" />
        <path
          d={BUBBLE_PATH}
          fill="#B8FF01"
          stroke="#0B0C10"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <ellipse
          cx="18.2"
          cy="18.2"
          rx="4.3"
          ry="5.1"
          fill="#FFFFFF"
          stroke="#0B0C10"
          strokeWidth="2"
        />
        <ellipse
          cx="28.6"
          cy="18.2"
          rx="4.3"
          ry="5.1"
          fill="#FFFFFF"
          stroke="#0B0C10"
          strokeWidth="2"
        />
        <circle cx="20.0" cy="17.5" r="2.1" fill="#0B0C10" />
        <circle cx="19.2" cy="16.6" r="0.65" fill="#FFFFFF" />
        <circle cx="30.4" cy="17.5" r="2.1" fill="#0B0C10" />
        <circle cx="29.6" cy="16.6" r="0.65" fill="#FFFFFF" />
      </svg>

      {showWordmark && (
        <span className="inline-flex items-center gap-1 leading-none">
          <span
            className={`font-display font-extrabold tracking-tight text-[var(--text-primary)] ${speechTextSize}`}
          >
            Speech
          </span>
          <span
            className={`brand-meme-badge inline-block -rotate-2 px-2 py-0.5 rounded-md border-2 border-[#0B0C10] shadow-[2px_2px_0_#0B0C10] font-display font-extrabold tracking-tight leading-none ${memeTextSize}`}
          >
            Meme
          </span>
        </span>
      )}
    </span>
  )
}
