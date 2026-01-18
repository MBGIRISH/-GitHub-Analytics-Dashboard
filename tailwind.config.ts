import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0d1117',
        foreground: '#c9d1d9',
        card: '#161b22',
        'card-border': '#30363d',
        primary: '#58a6ff',
        secondary: '#1f6feb',
        muted: '#8b949e',
        accent: '#21262d',
      },
    },
  },
  plugins: [],
}
export default config
