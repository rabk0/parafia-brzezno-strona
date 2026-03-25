/** @type {import('tailwindcss').Config} */

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        nabel: ['nabel, serif'],
      },
      fontSize: {
        base16: ['1rem', '1.5rem'] /* 16px 24px */,
        base: ['1.125rem', '1.625rem'] /* 18px 26px */,
      },
      colors: {
        primary: {
          0: 'rgba(150, 150, 150, 0.4)',
          1: 'rgba(242, 217, 211, 0.15)',
          25: '#faf0ed',
          50: '#f9ece9',
          75: '#f6e4e0',
          100: '#f2d9d3',
          200: '#eac6be',
          300: '#e3b3a9',
          400: '#d28e7f',
          500: '#c97b6b',
          600: '#b55542',
          700: '#ab412d', // pallet root
          800: '#943726',
          900: '#7e2e1f',
          950: '#682518',
          990: '#541c11',
        },
        accent: {
          50: '#ecf4f7',
          100: '#d9eaee',
          200: '#c5e0e6',
          300: '#b2d5dd',
          400: '#8bc0cc',
          500: '#77b6c4',
          600: '#4aa1b3',
          700: '#2d97ab', // pallet root
          800: '#268394',
          900: '#1f6f7e',
          950: '#114954',
          990: '#0b3740',
        },
      },
    },
  },
  plugins: [],
};
