/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        upBlue: '#0A47C4',
        upNavy: '#0F2454',
        upGold: '#F8B400',
      },
    },
  },
  plugins: [],
}
