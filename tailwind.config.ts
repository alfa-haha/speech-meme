import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary': 'var(--cta-lime)',
        'primary-hover': 'var(--cta-lime-hover)',
        'secondary': '#FFD166',
        'dark-bg': 'var(--bg-page)',
        'light-text': 'var(--text-primary)',
        'gray-text': 'var(--text-secondary)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'glow': '0 4px 20px rgba(184, 255, 1, 0.22)',
      },
    },
  },
  plugins: [],
}
export default config
