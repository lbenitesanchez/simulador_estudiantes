/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        upBlue: '#0f4fdc',
        upNavy: '#0f2358',
        upGold: '#f9bc30',
      },
    },
  },
  plugins: [],
}
