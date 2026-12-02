/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          brand: '#0B3D2E',
          dark: '#071F18',
        },
        gold: {
          light: '#E8C766',
          DEFAULT: '#C9A227',
          bright: '#F5D77A',
        },
        cream: '#F5EBC8',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 24px rgba(232, 199, 102, 0.25)',
        'gold-strong': '0 0 32px rgba(232, 199, 102, 0.45)',
      },
    },
  },
  plugins: [],
};
