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
        'primary': '#6C63FF',
        'primary-hover': '#8E83FF',
        'secondary': '#FFD166',
        'dark-bg': '#1E1E2F',
        'light-text': '#F5F5F5',
        'gray-text': '#B8B8C2',
      },
      boxShadow: {
        'glow': '0 4px 20px rgba(108, 99, 255, 0.2)',
      },
    },
  },
  plugins: [],
}
export default config