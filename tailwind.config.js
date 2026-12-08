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
          DEFAULT: '#ff2d3f',
          soft: '#ff8a94',
          deep: '#c1121f',
        },
        azure: {
          DEFAULT: '#2f6bff',
          soft: '#93b3ff',
          deep: '#1d4ed8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -8px rgba(255, 45, 63, 0.45)',
        card: '0 20px 50px -20px rgba(0, 0, 0, 0.8)',
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(135deg, #ff2d3f 0%, #c1121f 55%, #9f0f1a 100%)',
        'flag-gradient': 'linear-gradient(90deg, #e11d2a 0%, #ffffff 50%, #1d4ed8 100%)',
        'flag-stripe':
          'linear-gradient(90deg, #e11d2a 0 33.33%, #ffffff 33.33% 66.66%, #1d4ed8 66.66% 100%)',
        'brand-text':
          'linear-gradient(92deg, #ff2d3f 0%, #ff9aa3 28%, #ffffff 50%, #93b3ff 72%, #2f6bff 100%)',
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
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
        shimmer: 'shimmer 6s linear infinite',
        'pulse-slow': 'pulse-slow 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
