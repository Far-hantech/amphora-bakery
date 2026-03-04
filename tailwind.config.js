/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FDF6EE',
        rust: '#D4622A',
        chocolate: '#2C1A0E',
        blush: '#E8C4B8',
        gold: '#BFA16A',
        sage: '#9BAF8A',
        cream: '#F5EDE0',
      },
      fontFamily: {
        cormorant: ['Cormorant', 'serif'],
        baskerville: ['Libre Baskerville', 'serif'],
        jost: ['Jost', 'sans-serif'],
        fell: ['"IM Fell English"', 'serif'],
      },
    },
  },
  plugins: [],
}
