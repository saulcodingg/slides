import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: '#1a6cf0',
          2: '#3b8ef7',
          orange: '#d97706',
          'orange-2': '#f59e0b',
        },
        bg:      '#f0f4f8',
        surface: '#ffffff',
        border:  '#dde3ed',
        muted:   '#5a6a82',
        'code-bg': '#1a2236',
      },
      fontFamily: {
        sans: ['Segoe UI', 'system-ui', 'sans-serif'],
        mono: ['Cascadia Code', 'Fira Code', 'Courier New', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
