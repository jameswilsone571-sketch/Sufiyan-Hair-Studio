/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#171717',
        coal: '#111111',
        ivory: '#F6F2EA',
        cream: '#FCFAF6',
        gold: '#C5A46D',
        golddark: '#A8884F',
        taupe: '#A69B8B',
        stonewarm: '#E8E1D3',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'ui-sans-system', 'system-ui', 'sans-serif'],
      },
      letterSpacing: { widest2: '0.32em' },
      boxShadow: {
        luxe: '0 30px 60px -20px rgba(23,23,23,0.35)',
        soft: '0 18px 40px -18px rgba(23,23,23,0.25)',
      },
    },
  },
  plugins: [],
}
