/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0B0B0B',
          secondary: '#171717',
          card: '#1F1F1F',
          border: '#2A2A2A',
          gold: '#E5B93F',
          goldLight: '#F5CE62',
          goldDark: '#B88F23',
          red: '#E53935',
          textMuted: '#B8B8B8',
          textLight: '#F5F5F5',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        serif: ['Cinzel', 'Playfair Display', 'serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 20px -3px rgba(229, 185, 63, 0.25)',
        'gold-glow-lg': '0 0 30px -2px rgba(229, 185, 63, 0.4)',
        'luxury': '0 10px 30px -10px rgba(0, 0, 0, 0.8)',
      }
    },
  },
  plugins: [],
}
