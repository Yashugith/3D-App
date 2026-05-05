/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Orbitron"', 'sans-serif'],
        body:    ['"Syne"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        void:   '#030508',
        dim:    '#0a0e18',
        panel:  'rgba(255,255,255,0.04)',
        border: 'rgba(100,220,200,0.15)',
        cyan:   '#00e5c8',
        violet: '#7c5cfc',
        rose:   '#ff3ca0',
        muted:  'rgba(210,230,230,0.5)',
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        'float':     'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
      },
      keyframes: {
        float:     { '0%,100%': { transform: 'translateY(0px)' }, '50%': { transform: 'translateY(-12px)' } },
        pulseGlow: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.5' } },
      }
    }
  },
  plugins: []
}
