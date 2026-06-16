/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#2E4A3E',
          natural: '#486856',
          gold: '#A88E5D',
          beige: '#F6F2EC',
          text: '#2A2A2A',
        }
      },
      fontFamily: {
        heading: ['Playfair Display', 'Cormorant', 'serif'],
        body: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
