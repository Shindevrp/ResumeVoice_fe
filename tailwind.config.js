/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#20201f',
        paper: '#f7f7f4',
        sage: '#46675a',
        moss: '#dce6df',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px rgba(39, 52, 46, 0.10)',
      },
    },
  },
  plugins: [],
}
