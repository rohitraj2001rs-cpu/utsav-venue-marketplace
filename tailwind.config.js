/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        utsav: {
          maroon: '#6E2636',
          dark: '#4D1928',
          ivory: '#F5EFE5',
          paper: '#FFFCF7',
          gold: '#B58A4A',
          ink: '#302923',
          muted: '#806F62'
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif']
      },
      boxShadow: {
        soft: '0 12px 35px rgba(71, 42, 34, .08)'
      }
    }
  },
  plugins: []
}
