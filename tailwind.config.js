/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        autumn: {
          50: '#fdf8f3',
          100: '#fbeee0',
          200: '#f5d5b0',
          300: '#eeb578',
          400: '#e58c3f',
          500: '#d97123',
          600: '#c45719',
          700: '#a24218',
          800: '#82371b',
          900: '#6b2f19',
        },
        cream: '#faf7f2',
        ink: '#1a1a1a',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'serif'],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}