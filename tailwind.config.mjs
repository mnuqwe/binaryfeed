/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Newspaper-inspired palette
        paper: {
          DEFAULT: '#F4F1EA',  // off-white aged-paper background
          dark: '#0A0A0A',     // deep black
          ink: '#1A1A1A',      // body ink
          muted: '#5A5A5A',    // captions, metadata
          rule: '#1A1A1A',     // editorial rules
          edge: '#D8D2C4',     // tonal edges, borders
        },
        accent: {
          DEFAULT: '#00D26A',  // electric green — single signature accent
          ink: '#003D1F',      // dark variant for hover states on light bg
        },
      },
      fontFamily: {
        // Headlines: serif, editorial weight
        serif: ['"Playfair Display"', '"Times New Roman"', 'Georgia', 'serif'],
        // Body: humanist sans
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        // Code, prompts, technical bits
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        // Kicker / nameplate small caps
        display: ['"Bodoni Moda"', '"Playfair Display"', 'Georgia', 'serif'],
      },
      fontSize: {
        // Newspaper-scale typography
        'masthead': ['clamp(3rem, 9vw, 7rem)', { lineHeight: '0.9', letterSpacing: '-0.04em', fontWeight: '900' }],
        'lede': ['clamp(2rem, 4.5vw, 3.75rem)', { lineHeight: '1.05', letterSpacing: '-0.02em', fontWeight: '800' }],
        'kicker': ['0.75rem', { lineHeight: '1', letterSpacing: '0.18em', fontWeight: '700' }],
      },
      letterSpacing: {
        smallcaps: '0.18em',
      },
      boxShadow: {
        'paper': '0 1px 0 rgba(0,0,0,0.04), 0 0 0 1px rgba(0,0,0,0.04)',
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.9s ease-out both',
        'slide-mast': 'slide-mast 1s cubic-bezier(0.22, 1, 0.36, 1) both',
        'rule-draw': 'rule-draw 1.2s cubic-bezier(0.22, 1, 0.36, 1) both',
        'ticker': 'ticker 60s linear infinite',
        'kicker-blink': 'kicker-blink 1.6s ease-in-out infinite',
      },
      keyframes: {
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-mast': {
          '0%': { opacity: '0', transform: 'translateY(-12px)', letterSpacing: '0.02em' },
          '60%': { opacity: '1' },
          '100%': { opacity: '1', transform: 'translateY(0)', letterSpacing: '-0.04em' },
        },
        'rule-draw': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
        'ticker': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'kicker-blink': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.45' },
        },
      },
    },
  },
  plugins: [],
};
