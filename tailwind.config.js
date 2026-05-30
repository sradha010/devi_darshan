/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary:      '#08142D',
        'primary-mid':'#0d1f3c',
        'primary-lt': '#172b55',
        gold:         '#E8C547',
        'gold-dk':    '#c9a830',
        accent:       '#FF8C42',
        maroon:       '#8B0000',
        'maroon-lt':  '#a80000',
        ivory:        '#FFF9F0',
        cream:        '#FFF8F0',
        'text-dk':    '#2C1A0E',
        'muted-bg':   '#F5EDE0',
        sacred:       '#0B0B0F',
        saffron:      '#FF9933',
      },
      fontFamily: {
        hindi:   ['"Noto Serif Devanagari"', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
        divine:  ['Cinzel', 'serif'],
      },
      backgroundImage: {
        'grad-gold':   'linear-gradient(135deg,#E8C547 0%,#FF8C42 100%)',
        'grad-hero':   'linear-gradient(160deg,#08142D 0%,#0d1f3c 50%,#1a0f00 100%)',
        'grad-maroon': 'linear-gradient(135deg,#8B0000 0%,#6b0000 50%,#8B0000 100%)',
        'grad-dk':     'linear-gradient(180deg,#08142D 0%,#0a1528 100%)',
      },
      boxShadow: {
        gold:     '0 0 30px rgba(232,197,71,.35),0 0 60px rgba(232,197,71,.12)',
        'gold-lg':'0 0 50px rgba(232,197,71,.55),0 0 100px rgba(232,197,71,.22)',
        card:     '0 8px 40px rgba(0,0,0,.4)',
      },
      animation: {
        'spin-slow': 'spin 60s linear infinite',
        'glow':      'glowPulse 3s ease-in-out infinite',
        'live':      'pulseLive 2s infinite',
        'bounce-y':  'bounceY 2s ease-in-out infinite',
      },
      keyframes: {
        glowPulse: {
          '0%,100%': { filter: 'drop-shadow(0 0 12px rgba(232,197,71,.5))' },
          '50%':     { filter: 'drop-shadow(0 0 28px rgba(232,197,71,.9))' },
        },
        pulseLive: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(229,57,53,.5)' },
          '50%':     { boxShadow: '0 0 0 7px rgba(229,57,53,0)' },
        },
        bounceY: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(8px)' },
        },
      },
    },
  },
  plugins: [],
}
