/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Cream / off-white paper
        paper: {
          DEFAULT: '#F5F2EC',
          deep: '#EFEBE1',
          line: '#E4DFD2',
        },
        // Pure ink
        ink: {
          DEFAULT: '#0E0D0B',
          soft: '#1A1815',
          mute: '#6B665C',
        },
        // Small manga "power-system" accent glyphs — used sparingly
        accent: {
          red: '#D6482B',   // vermillion / hanko red
          blue: '#2B4CD6',
          gold: '#E0A82E',
          green: '#2E8B57',
        },
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
        jp: ['"Noto Sans JP"', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.06em',
      },
      keyframes: {
        'scroll-cue': {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.3' },
          '50%': { transform: 'translateY(8px)', opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'ink-drift': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(1.5deg)' },
        },
      },
      animation: {
        'scroll-cue': 'scroll-cue 1.6s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
        'ink-drift': 'ink-drift 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
