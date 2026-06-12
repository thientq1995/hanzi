/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#00d1b2', // Turquoise/Greenish
          DEFAULT: '#00c4a7',
          dark: '#00b89c',
        },
        duo: {
          green: '#58cc02',
          'green-dark': '#46a302',
          blue: '#1cb0f6',
          yellow: '#ffc800',
          red: '#ff4b4b',
        }
      },
      fontFamily: {
        'han': ['"Noto Sans SC"', '"Noto Sans TC"', 'serif'],
      }
    },
  },
  plugins: [],
}
