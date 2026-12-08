/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#060708',
          900: '#0a0b0d',
          850: '#0f1114',
          800: '#14161a',
          700: '#1b1e24',
          600: '#262a32',
        },
        accent: {
          DEFAULT: '#22c55e',
          soft: '#86efac',
          deep: '#15803d',
        },
        crimson: {
          DEFAULT: '#e11d2a',
          soft: '#ff8a94',
          deep: '#c1121f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(34, 197, 94, 0.45)',
        card: '0 20px 50px -20px rgba(0, 0, 0, 0.8)',
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #22c55e 0%, #15803d 55%, #0f6b34 100%)',
        'flag-gradient': 'linear-gradient(90deg, #12a150 0%, #ffffff 50%, #e11d2a 100%)',
        'flag-stripe':
          'linear-gradient(90deg, #12a150 0 33.33%, #ffffff 33.33% 66.66%, #e11d2a 66.66% 100%)',
        'brand-text':
          'linear-gradient(92deg, #22c55e 0%, #86efac 26%, #ffffff 50%, #ff9aa3 74%, #e11d2a 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.9' },
        },
        'ken-burns': {
          '0%': { transform: 'scale(1.04) translate3d(0, 0, 0)' },
          '100%': { transform: 'scale(1.14) translate3d(-1.5%, -1.5%, 0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        shimmer: 'shimmer 6s linear infinite',
        'pulse-slow': 'pulse-slow 5s ease-in-out infinite',
        'ken-burns': 'ken-burns 28s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
}
