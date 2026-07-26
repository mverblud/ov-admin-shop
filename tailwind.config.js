/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FFF8E6',
          100: '#FFEFC0',
          200: '#FFE299',
          300: '#FFD466',
          400: '#FFC733',
          500: '#FFBA00',
          600: '#CC9500',
          700: '#997000',
          800: '#664A00',
          900: '#332500',
        },
      },
    },
  },
  plugins: [],
}
