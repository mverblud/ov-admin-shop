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
        ink: {
          50: '#EDF1F3',
          100: '#D3DBDF',
          200: '#A7B7BE',
          300: '#7B929C',
          400: '#4F6E7B',
          500: '#273944',
          600: '#223039',
          700: '#1B262D',
          800: '#131B20',
          900: '#0C1114',
          950: '#070A0C',
        },
        accent: {
          400: '#6FC6C8',
          500: '#4AB4B6',
          600: '#3A9092',
        },
      },
    },
  },
  plugins: [],
}
