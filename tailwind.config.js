/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FAF7F2',
        coral: '#E8896A',
        peach: '#F4A47A',
        blush: '#E8B4B8',
        rose: '#D4899A',
        charcoal: '#2C2C2C',
        muted: '#6B6460',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
