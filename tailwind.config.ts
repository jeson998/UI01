import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"Segoe UI"',
          'sans-serif',
        ],
        serif: ['"Instrument Serif"', 'Newsreader', '"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        ink: {
          primary: 'var(--lp-ink-primary)',
          secondary: 'var(--lp-ink-secondary)',
          muted: 'var(--lp-ink-muted)',
          subtle: 'var(--lp-ink-subtle)',
        },
      },
      borderRadius: {
        shell: '44px',
        well: '36px',
        card: '28px',
        'card-sm': '24px',
      },
    },
  },
  plugins: [],
} satisfies Config;
