/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f6f5f3',
          100: '#e9e6e1',
          200: '#d3cdc4',
          300: '#b3a99c',
          400: '#8c7f6e',
          500: '#6f6354',
          600: '#564c40',
          700: '#3f372f',
          800: '#2a2520',
          900: '#1a1714',
          950: '#0d0c0a',
        },
        gold: {
          50: '#fbf7ee',
          100: '#f5ecd4',
          200: '#ead7a8',
          300: '#ddbd76',
          400: '#d4a44f',
          500: '#c08b3a',
          600: '#a66f2e',
          700: '#845428',
          800: '#6d4527',
          900: '#5d3a24',
        },
        cream: {
          50: '#fdfcfa',
          100: '#f8f5ef',
          200: '#f1ebe0',
          300: '#e7ddca',
          400: '#d8c9ac',
        },
        leather: {
          400: '#a9764f',
          500: '#8a5a3a',
          600: '#6f4628',
          700: '#573620',
          800: '#3f2818',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.25em',
        ultra: '0.4em',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'scale-in': 'scaleIn 0.7s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
