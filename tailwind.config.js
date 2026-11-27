/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#F5F1E9',
          50: '#FAF8F4',
          100: '#F5F1E9',
          200: '#E8E0D2',
          300: '#DDD0BC',
        },
        sand: {
          DEFAULT: '#D8CBB8',
          light: '#E5DCce',
          dark: '#BBAA94',
        },
        charcoal: {
          DEFAULT: '#292824',
          soft: '#36342F',
          muted: '#4A4842',
          deep: '#1D1C19',
        },
        bronze: {
          DEFAULT: '#A58B68',
          light: '#BC9F79',
          dark: '#8C7454',
          subtle: '#C8B79F',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'luxury': '0.25em',
        'subtle': '0.12em',
      },
      transitionTimingFunction: {
        'luxury': 'cubic-bezier(0.22, 1, 0.36, 1)',
      }
    },
  },
  plugins: [],
}
