/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'sans-serif'
        ],
        display: ['"Noto Serif SC"', 'Georgia', 'serif']
      },
      boxShadow: {
        glow: '0 0 80px rgba(116, 196, 255, 0.18)',
        panel: '0 24px 80px rgba(0, 0, 0, 0.36)'
      },
      keyframes: {
        drift: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(18px, -14px, 0) scale(1.04)' }
        },
        pulseLine: {
          '0%, 100%': { opacity: '0.32', transform: 'scaleY(0.62)' },
          '50%': { opacity: '0.9', transform: 'scaleY(1)' }
        },
        floatIn: {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' }
        }
      },
      animation: {
        drift: 'drift 10s ease-in-out infinite',
        floatIn: 'floatIn 520ms ease-out both',
        pulseLine: 'pulseLine 1.4s ease-in-out infinite'
      }
    }
  },
  plugins: []
}
