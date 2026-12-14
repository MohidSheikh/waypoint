/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wp: {
          blue: '#175A96',
          'blue-dark': '#104270',
          'blue-soft': '#EBF3FA',
          coral: '#F47759',
          'coral-dark': '#DF5D3F',
          'coral-soft': '#FEF0EC',
          yellow: '#FFD66B',
          'yellow-soft': '#FFF6DC',
          cream: '#FFF8EC',
          'cream-deep': '#F7EEDB',
          green: '#BCE6AE',
          'green-dark': '#2D6A3E',
          'green-soft': '#EEF9EA',
          navy: '#29334D',
          'navy-muted': '#55607A',
          white: '#FFFFFF',
          border: '#E8DFCF',
        }
      },
      fontFamily: {
        display: ['"Nunito"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        'card': '0 4px 20px -2px rgba(41, 51, 77, 0.06), 0 1px 4px rgba(41, 51, 77, 0.04)',
        'card-hover': '0 14px 32px -6px rgba(23, 90, 150, 0.12), 0 4px 10px rgba(41, 51, 77, 0.05)',
        'journal': '0 10px 30px -8px rgba(41, 51, 77, 0.10)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      }
    },
  },
  plugins: [],
};
